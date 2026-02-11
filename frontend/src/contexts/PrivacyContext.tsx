import { createContext, useContext, useState, ReactNode } from 'react';
import type { PrivacySettings } from '../lib/types';

interface PrivacyContextType {
  privacy: PrivacySettings;
  updatePrivacy: (key: keyof PrivacySettings, value: boolean) => void;
  canUseLocation: () => boolean;
  canUseCamera: () => boolean;
  canUseMicrophone: () => boolean;
  canCollectData: () => boolean;
  canUseAnalytics: () => boolean;
}

const PrivacyContext = createContext<PrivacyContextType | undefined>(undefined);

export function PrivacyProvider({ children }: { children: ReactNode }) {
  const [privacy, setPrivacy] = useState<PrivacySettings>({
    dataCollection: true,
    analytics: true,
    locationTracking: true,
    cameraUsage: true,
    microphoneUsage: true,
    localProcessingOnly: false,
  });

  const updatePrivacy = (key: keyof PrivacySettings, value: boolean) => {
    setPrivacy((prev) => ({ ...prev, [key]: value }));
  };

  const canUseLocation = () => privacy.locationTracking;
  const canUseCamera = () => privacy.cameraUsage;
  const canUseMicrophone = () => privacy.microphoneUsage;
  const canCollectData = () => privacy.dataCollection;
  const canUseAnalytics = () => privacy.analytics;

  return (
    <PrivacyContext.Provider
      value={{
        privacy,
        updatePrivacy,
        canUseLocation,
        canUseCamera,
        canUseMicrophone,
        canCollectData,
        canUseAnalytics,
      }}
    >
      {children}
    </PrivacyContext.Provider>
  );
}

export function usePrivacy() {
  const context = useContext(PrivacyContext);
  if (context === undefined) {
    throw new Error('usePrivacy must be used within a PrivacyProvider');
  }
  return context;
}
