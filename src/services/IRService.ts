import { NativeModules, Platform } from 'react-native';
import { IRCommand } from './IRCodes';

export interface IRResult {
  success: boolean;
  error?: string;
}

// Vérifie si le téléphone a un émetteur IR
export const hasIREmitter = (): boolean => {
  if (Platform.OS !== 'android') return false;
  return !!NativeModules.ConsumerIrManager;
};

// Convertit le code hex en pattern de pulses IR
const hexToPattern = (hexCode: string, frequency: number): number[] => {
  const period = Math.round(1000000 / frequency);
  const patterns: number[] = [];
  patterns.push(Math.round(9000 / period));
  patterns.push(Math.round(4500 / period));

  // Données bit par bit
  const binary = parseInt(hexCode, 16).toString(2).padStart(32, '0');
  for (const bit of binary) {
    patterns.push(Math.round(562 / period));  
    if (bit === '1') {
      patterns.push(Math.round(1687 / period));
    } else {
      patterns.push(Math.round(562 / period));
    }
  }

  // Stop bit
  patterns.push(Math.round(562 / period));

  return patterns;
};

//commande IR
export const sendIRCommand = async (command: IRCommand): Promise<IRResult> => {
  console.log(`[IR] Envoi commande : ${command.name}`);
  console.log(`[IR] Code : ${command.code}`);
  console.log(`[IR] Protocole : ${command.protocol}`);
  console.log(`[IR] Fréquence : ${command.frequency} Hz`);

  if (Platform.OS !== 'android') {
    console.warn('[IR] Plateforme non supportée');
    return { success: false, error: 'IR uniquement disponible sur Android' };
  }

  const { ConsumerIrManager } = NativeModules;

  if (!ConsumerIrManager) {
    console.error('[IR] ConsumerIrManager introuvable');
    return { success: false, error: 'Pas d\'émetteur IR' };
  }

  try {
    const pattern = hexToPattern(command.code, command.frequency);
    console.log(`[IR] Pattern généré : ${pattern.length} pulses`);
    await ConsumerIrManager.transmit(command.frequency, pattern);
    console.log('[IR] Transmission réussie');
    return { success: true };
  } catch (error: any) {
    console.error('[IR] Erreur transmission :', error?.message);
    return { success: false, error: error?.message };
  }
};