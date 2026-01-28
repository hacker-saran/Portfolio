import { useState, useEffect } from 'react';
import portfolioData from '../data/portfolio';
import { PortfolioData } from '../types';

export const usePortfolioData = (): PortfolioData => {
    const [data, setData] = useState<PortfolioData>(portfolioData);

    useEffect(() => {
        // In a real app, this might fetch from an API
        setData(portfolioData);
    }, []);

    return data;
};
