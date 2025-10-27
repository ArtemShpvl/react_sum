import React from 'react';
import './App.scss';
import { Sum } from './components/Sum/Sum';

export const App = () => (
  <div>
    <Sum x={2} y={3} />

    <Sum x={-5} y={5} />

    <Sum x={10} y={0} />

    <Sum x={0} y={5} />

    <Sum x={0} y={0} />
  </div>
);
