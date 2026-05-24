import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '@/components';

describe('Button Component', () => {
  describe('Rendering', () => {
    it('renders correctly', () => {
      render(<Button>Click me</Button>);
      const button = screen.getByRole('button', { name: /click me/i });
      expect(button).toBeInTheDocument();
    });

    it('renders all variants', () => {
      const variants = ['primary', 'secondary', 'tertiary', 'ghost', 'danger'];
      variants.forEach((variant) => {
        const { unmount } = render(
          <Button variant={variant as any}>{variant}</Button>,
        );
        expect(screen.getByRole('button', { name: new RegExp(variant) })).toBeInTheDocument();
        unmount();
      });
    });

    it('renders all sizes', () => {
      const sizes = ['sm', 'md', 'lg'];
      sizes.forEach((size) => {
        const { unmount } = render(<Button size={size as any}>{size}</Button>);
        expect(screen.getByRole('button', { name: new RegExp(size) })).toBeInTheDocument();
        unmount();
      });
    });
  });

  describe('States', () => {
    it('disables button when disabled prop is true', () => {
      render(<Button disabled>Disabled</Button>);
      const button = screen.getByRole('button');
      expect(button).toBeDisabled();
    });

    it('disables button when isLoading is true', () => {
      render(<Button isLoading>Loading</Button>);
      const button = screen.getByRole('button');
      expect(button).toBeDisabled();
    });

    it('shows loading text', () => {
      render(<Button isLoading>Loading</Button>);
      expect(screen.getByText('Loading')).toBeInTheDocument();
    });
  });

  describe('Interaction', () => {
    it('calls onClick handler', async () => {
      const handleClick = jest.fn();
      render(<Button onClick={handleClick}>Click</Button>);

      const button = screen.getByRole('button');
      await userEvent.click(button);

      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('does not call onClick when disabled', async () => {
      const handleClick = jest.fn();
      render(
        <Button onClick={handleClick} disabled>
          Click
        </Button>,
      );

      const button = screen.getByRole('button');
      await userEvent.click(button);

      expect(handleClick).not.toHaveBeenCalled();
    });

    it('does not call onClick when loading', async () => {
      const handleClick = jest.fn();
      render(
        <Button onClick={handleClick} isLoading>
          Click
        </Button>,
      );

      const button = screen.getByRole('button');
      await userEvent.click(button);

      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  describe('Accessibility', () => {
    it('has proper ARIA attributes', () => {
      render(<Button>Click</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveAccessibleName('Click');
    });

    it('is focusable', () => {
      render(<Button>Focus me</Button>);
      const button = screen.getByRole('button');
      expect(button).not.toHaveAttribute('tabindex', '-1');
    });

    it('has visible focus state', async () => {
      render(<Button>Focus</Button>);
      const button = screen.getByRole('button');

      button.focus();
      expect(button).toHaveFocus();
    });
  });
});
