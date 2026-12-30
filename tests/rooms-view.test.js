import {after, before, beforeEach, describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {createServer} from 'vite';

const day15 = [
  {id: 1, name: 'Phòng Sen', capacity: 6, bookedSlots: [{startTime: '09:00', endTime: '10:00'}]},
  {id: 2, name: 'Phòng Trúc', capacity: 10, bookedSlots: []},
];
const json = (body, status = 200) => async () => new Response(JSON.stringify(body), {status});

describe('RoomsView', () => {
  let vite;
  let dom;
  let React;
  let createRoot;
  let RoomsView;
  let root;
  const realFetch = globalThis.fetch;

  before(async () => {
    dom = new JSDOM('<div id="root"></div>');
    Object.assign(globalThis, {window: dom.window, document: dom.window.document, IS_REACT_ACT_ENVIRONMENT: true});
    React = await import('react');
    ({createRoot} = await import('react-dom/client'));
    vite = await createServer({server: {middlewareMode: true, hmr: false, ws: false}, appType: 'custom', logLevel: 'error'});
    RoomsView = (await vite.ssrLoadModule('/src/RoomsView.jsx')).default;
  });

  after(async () => {
    await React.act(async () => root.unmount());
    globalThis.fetch = realFetch;
    await vite.close();
    dom.window.close();
  });

  beforeEach(async () => {
    if (root) await React.act(async () => root.unmount());
    root = createRoot(document.getElementById('root'));
  });

  const settle = () => React.act(() => new Promise((resolve) => setTimeout(resolve, 20)));
  const open = async (respond) => {
    globalThis.fetch = respond;
    await React.act(async () => root.render(React.createElement(RoomsView, {onBookRoom() {}})));
    await settle();
  };
  const type = async (selector, value) => {
    const input = document.querySelector(selector);
    await React.act(async () => {
      Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype, 'value').set.call(input, value);
      input.dispatchEvent(new dom.window.Event('input', {bubbles: true}));
    });
    await settle();
  };
  const people = (value) => type('.people-filter input', value);
  const texts = (selector) => [...document.querySelectorAll(selector)].map((node) => node.textContent).filter(Boolean);

  it('filters cards, reports bad input and shows every room again when cleared', async () => {
    await open(json(day15));
    await people('8');
    assert.deepEqual(texts('.card-title'), ['Phòng Trúc']);
    for (const bad of ['-1', 'abc']) {
      await people(bad);
      assert.equal(texts('.feedback.error').length, 1);
      assert.equal(texts('.card-title').length, 2);
    }
    await people('');
    assert.deepEqual(texts('.feedback.error'), []);
    assert.equal(texts('.card-title').length, 2);
  });

  it('says so when no room is big enough, without echoing the typed number', async () => {
    await open(json(day15));
    await people('9'.repeat(400));
    assert.deepEqual(texts('.muted-text'), ['Không có phòng nào phù hợp.']);
  });

  it('shows only the Vietnamese load error when the API fails', async () => {
    const failures = {
      500: json({}, 500),
      network: async () => { throw new TypeError('Failed to fetch'); },
      html: async () => new Response('<html>'),
      notList: json({}),
    };
    for (const [name, respond] of Object.entries(failures)) {
      await React.act(async () => root.unmount());
      root = createRoot(document.getElementById('root'));
      await open(respond);
      await people('8');
      assert.deepEqual(texts('.feedback.error'), ['Không tải được danh sách phòng'], name);
      assert.deepEqual(texts('.muted-text'), [], name);
    }
  });

  it('does not keep the previous day on screen when loading the new day fails', async () => {
    await open(json(day15));
    await type('.date-field-input', '2027-03-16');
    assert.equal(texts('.card-title').length, 2);
    globalThis.fetch = json({}, 500);
    await type('.date-field-input', '2027-03-17');
    assert.deepEqual(texts('.card-title'), []);
  });
});
