import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

test('renders the front-end skill tree and its seven skill nodes', () => {
  const { getByText, getByTestId } = render(<App />);
  const heading = getByText('Front End Developer Skills');
  expect(heading.tagName).toBe('H2');
  expect(getByText(/7\s*skills/i)).toBeInTheDocument();

  for (const skill of ['html', 'css', 'bootstrap', 'javascript', 'jquery', 'command', 'react']) {
    const node = getByTestId('web-' + skill);
    expect(node).toBeVisible();
    const iconPath = node.querySelector('img').getAttribute('src');
    expect(iconPath).toMatch(new RegExp('/' + skill + '\\.png$'));
  }
});
