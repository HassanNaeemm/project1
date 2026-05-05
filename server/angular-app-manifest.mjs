
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/project1/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/project1"
  },
  {
    "renderMode": 2,
    "route": "/project1/material"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-YRNOZ5SS.js"
    ],
    "route": "/project1/about"
  },
  {
    "renderMode": 2,
    "route": "/project1/contact"
  },
  {
    "renderMode": 2,
    "route": "/project1/gallery"
  },
  {
    "renderMode": 2,
    "route": "/project1/list"
  },
  {
    "renderMode": 2,
    "route": "/project1/search"
  },
  {
    "renderMode": 2,
    "route": "/project1/login"
  },
  {
    "renderMode": 2,
    "route": "/project1/api"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 25475, hash: '059b8f9ae5f74e97f0c5ddd61e5400e5df3f4fb6cf7953c2c1a805b35237d20a', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 17989, hash: '602cb798d17144adea40f915404e1f54c258f2eb40c54490006f4752fea70944', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 30882, hash: 'eaea422daea0a4ab081d131fd12a2ecac4cbcd5c1064b01bf431fda1000a0753', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'gallery/index.html': {size: 30882, hash: 'eaea422daea0a4ab081d131fd12a2ecac4cbcd5c1064b01bf431fda1000a0753', text: () => import('./assets-chunks/gallery_index_html.mjs').then(m => m.default)},
    'login/index.html': {size: 30882, hash: 'eaea422daea0a4ab081d131fd12a2ecac4cbcd5c1064b01bf431fda1000a0753', text: () => import('./assets-chunks/login_index_html.mjs').then(m => m.default)},
    'about/index.html': {size: 30935, hash: '20ccd25bc993d83fc2e153948d5467e8146744e68c923fe838189d983f53cbd9', text: () => import('./assets-chunks/about_index_html.mjs').then(m => m.default)},
    'api/index.html': {size: 30882, hash: 'eaea422daea0a4ab081d131fd12a2ecac4cbcd5c1064b01bf431fda1000a0753', text: () => import('./assets-chunks/api_index_html.mjs').then(m => m.default)},
    'material/index.html': {size: 30882, hash: 'eaea422daea0a4ab081d131fd12a2ecac4cbcd5c1064b01bf431fda1000a0753', text: () => import('./assets-chunks/material_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 30882, hash: 'eaea422daea0a4ab081d131fd12a2ecac4cbcd5c1064b01bf431fda1000a0753', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'styles-OPUTW5UJ.css': {size: 8043, hash: 'i68XcmjPijU', text: () => import('./assets-chunks/styles-OPUTW5UJ_css.mjs').then(m => m.default)}
  },
};
