import { MemoryRouter } from 'react-router-dom';
import { AppProvider }  from '../src/context/AppContext';

export const parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" },
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date:  /Date$/,
    },
  },
  backgrounds: {
    default: 'light',
    values: [
      { name: 'light', value: '#f7f7f5' },
      { name: 'white', value: '#ffffff' },
      { name: 'navy',  value: '#1c2b3a' },
    ],
  },
};

// Inject global reset
if (typeof document !== 'undefined' && !document.getElementById('tc-global')) {
  const style = document.createElement('style');
  style.id = 'tc-global';
  style.textContent = `
    *, *::before, *::after { box-sizing: border-box; }
    body { margin: 0; font-family: 'Helvetica Neue', Arial, sans-serif; background: #f7f7f5; }
    @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
    @keyframes spin { to { transform: rotate(360deg); } }
    @keyframes slideIn { from{transform:translateX(110%);opacity:0} to{transform:translateX(0);opacity:1} }
  `;
  document.head.appendChild(style);
}

export const decorators = [
  (Story) => (
    <MemoryRouter>
      <AppProvider>
        <div style={{ padding: '16px' }}>
          <Story/>
        </div>
      </AppProvider>
    </MemoryRouter>
  ),
];
