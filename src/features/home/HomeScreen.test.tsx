import { render, screen } from '@testing-library/react-native';

import { HomeScreen } from './HomeScreen';

describe('HomeScreen', () => {
  it('shows the app title', async () => {
    await render(<HomeScreen />);

    expect(screen.getByText('Gym')).toBeTruthy();
  });
});
