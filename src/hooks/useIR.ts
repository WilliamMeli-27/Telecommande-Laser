import { useState, useCallback } from 'react';
import { sendIRCommand, hasIREmitter } from '../services/IRService';
import { IRCommand, TVBrand, SAMSUNG, ALL_BRANDS } from '../services/IRCodes';

export const useIR = () => {
  const [selectedBrand, setSelectedBrand] = useState<TVBrand>(SAMSUNG);
  const [isSending, setIsSending] = useState(false);
  const [lastError, setLastError] = useState<string | null>(null);
  const irAvailable = hasIREmitter();

  const sendCommand = useCallback(async (command: IRCommand) => {
    if (!irAvailable) {
      setLastError('Émetteur IR non disponible sur cet appareil');
      return;
    }

    setIsSending(true);
    setLastError(null);

    try {
      const result = await sendIRCommand(command);
      if (!result.success) setLastError(result.error ?? 'Erreur inconnue');
    } finally {
      setIsSending(false);
    }
  }, [irAvailable]);

  // Raccourcis pour chaque bouton
  const power       = () => sendCommand(selectedBrand.commands.power);
  const volumeUp    = () => sendCommand(selectedBrand.commands.volumeUp);
  const volumeDown  = () => sendCommand(selectedBrand.commands.volumeDown);
  const channelUp   = () => sendCommand(selectedBrand.commands.channelUp);
  const channelDown = () => sendCommand(selectedBrand.commands.channelDown);
  const mute        = () => sendCommand(selectedBrand.commands.mute);
  const source      = () => sendCommand(selectedBrand.commands.source);
  const menu        = () => sendCommand(selectedBrand.commands.menu);
  const ok          = () => sendCommand(selectedBrand.commands.ok);
  const back        = () => sendCommand(selectedBrand.commands.back);
  const up          = () => sendCommand(selectedBrand.commands.up);
  const down        = () => sendCommand(selectedBrand.commands.down);
  const left        = () => sendCommand(selectedBrand.commands.left);
  const right       = () => sendCommand(selectedBrand.commands.right);

  return {
    // État
    irAvailable,
    isSending,
    lastError,
    selectedBrand,
    allBrands: ALL_BRANDS,
    
    setSelectedBrand,

    // Commandes TV
    power, volumeUp, volumeDown,
    channelUp, channelDown, mute,
    source, menu, ok, back,
    up, down, left, right,
  };
};