
import React from 'react';
import { LetterData } from '../../types';
import Header from '../Header';
import Footer from '../Footer';
import { PRICING } from '../../constants';

interface Props {
  letterData: LetterData;
  onGoBack: () => void;
  onConfirmAndPay: () => void;
}

const ReviewPage: React.FC<Props> = ({ letterData, onGoBack, onConfirmAndPay }) => {
    const [view, setView] = React.useState<'letter' | 'envelope'>('letter');

    const calculateTotal = () => {
        let total = PRICING.BASE;
        if (letterData.design.addOns.handwrittenStyle) total += PRICING.HANDWRITTEN_STYLE;
        if (letterData.design.addOns.sticker) total += PRICING.STICKER;
        return total;
    };

    const total = calculateTotal();

    const LetterPreview = () => (
        <div className="w-full max-w-2xl mx-auto bg-white p-12 shadow-lg border relative" style={{aspectRatio: '210/297'}}>
            <p className="absolute top-2 left-2 text-gray-300 text-xs select-none">Preview Only</p>
            <div className="text-primary whitespace-pre-wrap break-words" style={{fontFamily: letterData.message.font === 'Sinhala' ? "'Noto Sans Sinhala'" : "'Poppins'", fontSize: `${letterData.message.fontSize}px`}}>
                {letterData.message.content}
            </div>
        </div>
    );

    const EnvelopePreview = () => (
        <div className="w-full max-w-2xl mx-auto bg-[#D2B48C] p-8 shadow-lg border" style={{aspectRatio: '2/1'}}>
            <div className="w-1/2 h-1/2 bg-white/80 p-4 border-2 border-dashed border-gray-500">
                <p className="font-sans font-bold">{letterData.recipient.name}</p>
                <p className="font-sans whitespace-pre-line">{letterData.recipient.address}</p>
            </div>
            <div className="absolute top-4 right-4 w-16 h-16 bg-gray-200 border border-gray-400 flex items-center justify-center">
                <span className="text-xs">මුද්දරය</span>
            </div>
        </div>
    );

  return (
    <div className="flex flex-col min-h-screen">
      <Header onGoHome={onGoBack} />
      <main className="flex-grow bg-gray-50 py-12 px-4">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold text-center mb-8">Review & Confirm</h1>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="flex justify-center mb-4 space-x-2">
                <button onClick={() => setView('letter')} className={`px-4 py-2 rounded-lg ${view === 'letter' ? 'bg-brand-blue text-white' : 'bg-white'}`}>View as Letter</button>
                <button onClick={() => setView('envelope')} className={`px-4 py-2 rounded-lg ${view === 'envelope' ? 'bg-brand-blue text-white' : 'bg-white'}`}>View as Envelope</button>
              </div>
              {view === 'letter' ? <LetterPreview/> : <EnvelopePreview/>}
            </div>
            <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-lg h-fit">
                <h2 className="text-2xl font-bold mb-4">Summary</h2>
                <div className="space-y-3">
                    <div>
                        <h3 className="font-semibold">Recipient:</h3>
                        <p>{letterData.recipient.name}</p>
                    </div>
                     <div>
                        <h3 className="font-semibold">Message:</h3>
                        <p className="italic truncate">"{letterData.message.content.substring(0, 50)}..."</p>
                    </div>
                     <div>
                        <h3 className="font-semibold">Design:</h3>
                        <p>{letterData.design.template}, {letterData.design.envelopeColor} Envelope</p>
                    </div>
                     <hr/>
                     <div className="text-xl font-bold flex justify-between">
                         <span>Total Price:</span>
                         <span>රු. {total.toFixed(2)}</span>
                     </div>
                </div>
                <div className="mt-8">
                     <h3 className="font-semibold mb-2">Payment</h3>
                     <div className="bg-gray-100 p-4 rounded-lg text-center">
                         <p className="font-bold">PayHere / Stripe Integration</p>
                         <p className="text-sm text-gray-600">Secure and reliable payment processing for Sri Lankan cards and mobile wallets.</p>
                     </div>
                </div>
                <div className="mt-8 flex flex-col space-y-2">
                    <button onClick={onConfirmAndPay} className="w-full bg-accent text-white font-bold py-3 px-6 rounded-lg hover:bg-accent-dark transition-colors text-lg">
                        Confirm & Pay
                    </button>
                    <button onClick={onGoBack} className="w-full text-center text-gray-600 hover:underline">
                        Cancel
                    </button>
                </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ReviewPage;
