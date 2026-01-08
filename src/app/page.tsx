'use client';

import { Sidebar } from '@/components/layout/Sidebar';
import { Stepper } from '@/components/layout/Stepper';
import { SetupModal } from '@/components/shared/SetupModal';
import { Step1Sourcing } from '@/components/steps/Step1Sourcing';
import { Step2Analysis } from '@/components/steps/Step2Analysis';
import { Step3Interviews } from '@/components/steps/Step3Interviews';
import { Step4Detailed } from '@/components/steps/Step4Detailed';
import { Step5Report } from '@/components/steps/Step5Report';
import { useDemo } from '@/contexts/DemoContext';

export default function Home() {
  const { currentStep, isSetupComplete } = useDemo();

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1Sourcing />;
      case 2:
        return <Step2Analysis />;
      case 3:
        return <Step3Interviews />;
      case 4:
        return <Step4Detailed />;
      case 5:
        return <Step5Report />;
      default:
        return <Step1Sourcing />;
    }
  };

  return (
    <>
      <SetupModal />
      <div className="flex h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          {isSetupComplete && <Stepper />}
          <main className="flex-1 overflow-y-auto p-8">
            {isSetupComplete ? renderStep() : (
              <div className="flex items-center justify-center h-full text-gray-400">
                Configurez la démo pour commencer
              </div>
            )}
          </main>
        </div>
      </div>
    </>
  );
}
