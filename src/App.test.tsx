import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('Flames & Genes web application', () => {
  it('asks the user to choose between FLAMES and Genes and defaults to FLAMES', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /do you want to run flames or genes\?/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /1\. flames/i })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByRole('tab', { name: /2\. genes/i })).toHaveAttribute(
      'aria-selected',
      'false',
    );
  });

  it('computes FLAMES verdicts matching Main.c and logs numbered test cases', async () => {
    const user = userEvent.setup();
    render(<App />);

    const panel = screen.getByRole('tabpanel');
    const firstInput = within(panel).getByRole('textbox', { name: /^first name$/i });
    const secondInput = within(panel).getByRole('textbox', { name: /^second name$/i });

    await user.clear(firstInput);
    await user.type(firstInput, 'Mina');
    await user.clear(secondInput);
    await user.type(secondInput, 'Niko');
    await user.click(within(panel).getByRole('button', { name: /compute flames/i }));

    expect(within(panel).getByText('Mina wants to be LOVERS with Niko.')).toBeInTheDocument();
    expect(within(panel).getByText('Niko wants to be LOVERS with Mina.')).toBeInTheDocument();
    expect(
      screen.getAllByText('They will end up as a MARRIED couple.').length,
    ).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Test case 1')).toBeInTheDocument();

    // Test zero-match preset
    await user.click(within(panel).getByRole('button', { name: /zero spark/i }));
    expect(
      screen.getAllByText('They are not a thing. They will never be.').length,
    ).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Test case 2')).toBeInTheDocument();
  });

  it('switches to Genes mode and highlights overlapping 0-based matches', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('tab', { name: /2\. genes/i }));
    expect(screen.getByRole('tab', { name: /2\. genes/i })).toHaveAttribute(
      'aria-selected',
      'true',
    );

    const panel = screen.getByRole('tabpanel');
    const seqInput = within(panel).getByRole('textbox', { name: /main sequence/i });
    const subInput = within(panel).getByRole('textbox', { name: /substring to find/i });

    await user.clear(seqInput);
    await user.type(seqInput, 'AAAAAA');
    await user.clear(subInput);
    await user.type(subInput, 'AA');
    await user.click(within(panel).getByRole('button', { name: /^scan genes$/i }));

    expect(within(panel).getByRole('button', { name: '@0' })).toBeInTheDocument();
    expect(within(panel).getByRole('button', { name: '@4' })).toBeInTheDocument();
    expect(screen.getByText('Test case 1')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /clear log/i }));
    expect(screen.queryByText('Test case 1')).not.toBeInTheDocument();
  });

  it('toggles the procedural dither backdrop state cleanly', async () => {
    const user = userEvent.setup();
    render(<App />);

    const toggle = screen.getByRole('button', { name: /dither on/i });
    expect(toggle).toHaveAttribute('aria-pressed', 'true');

    await user.click(toggle);
    expect(screen.getByRole('button', { name: /dither off/i })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });
});
