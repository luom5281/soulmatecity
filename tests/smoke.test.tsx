import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { App } from '../src/App';

beforeAll(() => {
  window.scrollTo = vi.fn();
});

afterEach(() => {
  cleanup();
});

describe('应用骨架', () => {
  it('显示产品名', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /本命城市/ })).toBeInTheDocument();
  });

  it('可以选择中国县级单位并展示正确候选数', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('radio', { name: /^中国/ }));
    await user.click(screen.getByRole('radio', { name: /^县级单位/ }));
    expect(screen.getByText('2,974')).toBeInTheDocument();
  });

  it('全球模式可以进入第一题', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /开始找城市/ }));
    expect(await screen.findByText('背景问题')).toBeInTheDocument();
    expect(screen.getByText('待开始')).toBeInTheDocument();
    expect(screen.getByText(/不参与城市匹配/)).toBeInTheDocument();
    expect(screen.getByRole('checkbox', { name: /我不太确定/ })).toBeInTheDocument();
  });
});
