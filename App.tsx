
import React, { useState } from 'react';
import HomePage from './components/pages/HomePage';
import CreateLetterPage from './components/pages/CreateLetterPage';
import ReviewPage from './components/pages/ReviewPage';
import SuccessPage from './components/pages/SuccessPage';
import { LetterData } from './types';
import { initialLetterData } from './constants';

export type Page = 'home' | 'create' | 'review' | 'success';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [letterData, setLetterData] = useState<LetterData>(initialLetterData);

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };
  
  const handleLetterDataChange = (data: LetterData) => {
    setLetterData(data);
  };
  
  const resetAndGoHome = () => {
    setLetterData(initialLetterData);
    navigateTo('home');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onStart={() => navigateTo('create')} />;
      case 'create':
        return (
          <CreateLetterPage
            letterData={letterData}
            onDataChange={handleLetterDataChange}
            onProceedToReview={() => navigateTo('review')}
            onGoBackHome={() => navigateTo('home')}
          />
        );
      case 'review':
        return (
          <ReviewPage
            letterData={letterData}
            onGoBack={() => navigateTo('create')}
            onConfirmAndPay={() => navigateTo('success')}
          />
        );
      case 'success':
        return (
            <SuccessPage 
                orderId="OP-12345XYZ"
                onGoHome={resetAndGoHome}
            />
        );
      default:
        return <HomePage onStart={() => navigateTo('create')} />;
    }
  };

  return <div className="min-h-screen flex flex-col">{renderPage()}</div>;
};

export default App;
