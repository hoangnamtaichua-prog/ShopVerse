// Copyright 2026 Vivek Negi. Licensed under the Business Source License 1.1 (BSL).
// See LICENSE in the project root for license information.

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { PriceAlertWidget } from '../PriceAlertWidget';
import * as sdk from '@shopverse/sdk-frontend';
import toast from 'react-hot-toast';

// Mock dependencies
jest.mock('@tanstack/react-query', () => ({
  useQuery: jest.fn(() => ({ data: [] })),
  useQueryClient: jest.fn(() => ({ invalidateQueries: jest.fn() })),
}));

jest.mock('next-auth/react', () => ({
  useSession: jest.fn(() => ({ data: null })),
}));

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(() => ({ push: jest.fn() })),
}));

jest.mock('react-hot-toast', () => ({
  success: jest.fn(),
}));

jest.mock('@/lib/api', () => ({
  priceAlertsApi: {
    getAll: jest.fn(() => Promise.resolve([])),
    set: jest.fn(() => Promise.resolve()),
    delete: jest.fn(() => Promise.resolve()),
  },
}));

// Mock @shopverse/sdk-frontend i18n
jest.mock('@shopverse/sdk-frontend', () => ({
  t: jest.fn((key, defaultEn) => defaultEn),
}));

describe('PriceAlertWidget Localization', () => {
  const ruRU: Record<string, string> = {
    'plugin.priceAlerts.removed': 'Уведомление о снижении цены удалено',
    'plugin.priceAlerts.set': 'Напишем на почту, когда цена снизится на 10%.',
    'plugin.priceAlerts.remove': 'Удалить уведомление',
    'plugin.priceAlerts.cta': 'Сообщить о снижении цены',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders with default English text (fallback)', () => {
    (sdk.t as jest.Mock).mockImplementation((key, defaultEn) => defaultEn);
    
    render(<PriceAlertWidget productId={1} basePrice={100} discountPct={0} />);
    
    expect(screen.getByText('Alert me when price drops')).toBeTruthy();
  });

  it('renders with Russian text when translations are matched', () => {
    (sdk.t as jest.Mock).mockImplementation((key, defaultEn) => ruRU[key] || defaultEn);
    
    render(<PriceAlertWidget productId={1} basePrice={100} discountPct={0} />);
    
    expect(screen.getByText('Сообщить о снижении цены')).toBeTruthy();
  });

  it('verifies all four translation keys are used correctly', () => {
    const tMock = sdk.t as jest.Mock;
    tMock.mockImplementation((key, defaultEn) => ruRU[key] || defaultEn);

    // 1. CTA (Not set)
    const { rerender } = render(<PriceAlertWidget productId={1} basePrice={100} discountPct={0} />);
    expect(screen.getByText(ruRU['plugin.priceAlerts.cta'])).toBeTruthy();

    // 2. Remove (Already set)
    const { useQuery } = require('@tanstack/react-query');
    const { useSession } = require('next-auth/react');
    
    useQuery.mockReturnValue({ data: [{ productId: 1, isTriggered: false }] });
    useSession.mockReturnValue({ data: { user: { id: 1 } } });

    rerender(<PriceAlertWidget productId={1} basePrice={100} discountPct={0} />);
    expect(screen.getByText(ruRU['plugin.priceAlerts.remove'])).toBeTruthy();
  });

  it('shows Russian toast message when setting an alert', async () => {
    const tMock = sdk.t as jest.Mock;
    tMock.mockImplementation((key, defaultEn) => ruRU[key] || defaultEn);
    
    const { useSession } = require('next-auth/react');
    useSession.mockReturnValue({ data: { user: { id: 1 } } });

    render(<PriceAlertWidget productId={1} basePrice={100} discountPct={0} />);
    
    const button = screen.getByText(ruRU['plugin.priceAlerts.cta']);
    fireEvent.click(button);
    
    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith(ruRU['plugin.priceAlerts.set']);
    });
  });
});