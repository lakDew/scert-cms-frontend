import React from 'react';
import { useOutletContext } from 'react-router-dom';
import HeroSlider from '../../../components/HeroSlider/HeroSlider';
import AdmissionsShowcase from '../../../components/LiveAdmissionsShowcase/LiveAdmissionsShowcase';
import StatsCounter from '../../../components/StatsCounter/StatsCounter';
import DepartmentWings from '../../../components/DepartmentWings/DepartmentWings';
import KeyInitiatives from '../../../components/KeyInitiatives/KeyInitiatives';
import WhatsNew from '../../../components/WhatsNew/WhatsNew';
import QuickLinks from '../../../components/QuickLinks/QuickLinks';
import LatestUpdates from '../../../components/LatestUpdates/LatestUpdates';
import Deadlines from '../../../components/Deadlines/Deadlines';

export default function HomePage() {
  const { language } = useOutletContext();

  return (
    <>
      <HeroSlider language={language} />
      <AdmissionsShowcase language={language} />
      <StatsCounter language={language} />
      <DepartmentWings language={language} />
      <KeyInitiatives language={language} />
      <WhatsNew language={language} />
      <QuickLinks language={language} />
      <LatestUpdates language={language} />
      <Deadlines language={language} />
    </>
  );
}
