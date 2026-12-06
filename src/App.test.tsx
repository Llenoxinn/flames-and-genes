import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('Flames & Genes risograph zine application', () => {
  it('opens directly onto the explicit FLAMES or Genes chooser and defaults to FLAMES', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /pili ka: flames or genes\?/i }),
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

  it('computes FLAMES verdicts matching Main.c and logs replayable test cases', async () => {
    const user = userEvent.setup();
    render(<App />);

    const firstInput = screen.getByRole('textbox', { name: /^first name$/i });
    const secondInput = screen.getByRole('textbox', { name: /^second name$/i });

    await user.clear(firstInput);
    await user.type(firstInput, 'Mina');
    await user.clear(secondInput);
    await user.type(secondInput, 'Niko');
    await user.click(screen.getByRole('button', { name: /compute flames/i }));

    const sheet = screen.getByRole('tabpanel');
    expect(within(sheet).getByText('Mina wants to be LOVERS with Niko.')).toBeInTheDocument();
    expect(within(sheet).getByText('Niko wants to be LOVERS with Mina.')).toBeInTheDocument();
    expect(
      within(sheet).getByText('They will end up as a MARRIED couple.'),
    ).toBeInTheDocument();
    expect(screen.getByText('Test case 1')).toBeInTheDocument();

    // Switch to Genes, then click Test case 1 in the ledger to replay FLAMES
    await user.click(screen.getByRole('tab', { name: /2\. genes/i }));
    expect(screen.getByRole('tab', { name: /2\. genes/i })).toHaveAttribute(
      'aria-selected',
      'true',
    );

    await user.click(screen.getByRole('button', { name: /test case 1/i }));
    expect(screen.getByRole('tab', { name: /1\. flames/i })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(screen.getByRole('textbox', { name: /^first name$/i })).toHaveValue('Mina');
  });

  it('switches to Genes mode and highlights overlapping 0-based matches', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('tab', { name: /2\. genes/i }));

    const seqInput = screen.getByRole('textbox', { name: /main sequence/i });
    const subInput = screen.getByRole('textbox', { name: /substring to find/i });

    await user.clear(seqInput);
    await user.type(seqInput, 'AAAAAA');
    await user.clear(subInput);
    await user.type(subInput, 'AA');
    await user.click(screen.getByRole('button', { name: /^scan genes$/i }));

    const sheet = screen.getByRole('tabpanel');
    expect(within(sheet).getByRole('button', { name: '@0' })).toBeInTheDocument();
    expect(within(sheet).getByRole('button', { name: '@4' })).toBeInTheDocument();
    expect(screen.getByText('Test case 1')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /clear log/i }));
    expect(screen.queryByText('Test case 1')).not.toBeInTheDocument();
  });

  it('switches dither matrices and toggles the Main.c reference drawer', async () => {
    const user = userEvent.setup();
    render(<App />);

    const matrixGroup = screen.getByRole('group', { name: /^dither matrix$/i });
    const bayer8Btn = within(matrixGroup).getByRole('button', { name: '8x8' });
    await user.click(bayer8Btn);
    expect(bayer8Btn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Bayer 8x8')).toBeInTheDocument();

    const refButton = screen.getByRole('button', { name: /^main\.c$/i });
    await user.click(refButton);
    expect(screen.getByText(/original freshman c rules/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /close main\.c reference/i }));
    expect(screen.queryByText(/original freshman c rules/i)).not.toBeInTheDocument();
  });
});
