import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
export function render(props) { return renderToString(<App {...props}/>); }
