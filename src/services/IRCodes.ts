export interface IRCommand {
  name: string;
  code: string;       
  protocol: string;   
  frequency: number; 
}

export interface TVBrand {
  brand: string;
  commands: {
    power: IRCommand;
    volumeUp: IRCommand;
    volumeDown: IRCommand;
    channelUp: IRCommand;
    channelDown: IRCommand;
    mute: IRCommand;
    source: IRCommand;
    menu: IRCommand;
    ok: IRCommand;
    back: IRCommand;
    up: IRCommand;
    down: IRCommand;
    left: IRCommand;
    right: IRCommand;
  };
}

// Exemple Samsung
export const SAMSUNG: TVBrand = {
  brand: 'Samsung',
  commands: {
    power:      { name: 'Power',      code: 'E0E040BF', protocol: 'NEC', frequency: 38000 },
    volumeUp:   { name: 'Vol+',       code: 'E0E0E01F', protocol: 'NEC', frequency: 38000 },
    volumeDown: { name: 'Vol-',       code: 'E0E0D02F', protocol: 'NEC', frequency: 38000 },
    channelUp:  { name: 'CH+',        code: 'E0E048B7', protocol: 'NEC', frequency: 38000 },
    channelDown:{ name: 'CH-',        code: 'E0E008F7', protocol: 'NEC', frequency: 38000 },
    mute:       { name: 'Mute',       code: 'E0E0F00F', protocol: 'NEC', frequency: 38000 },
    source:     { name: 'Source',     code: 'E0E0807F', protocol: 'NEC', frequency: 38000 },
    menu:       { name: 'Menu',       code: 'E0E058A7', protocol: 'NEC', frequency: 38000 },
    ok:         { name: 'OK',         code: 'E0E016E9', protocol: 'NEC', frequency: 38000 },
    back:       { name: 'Back',       code: 'E0E01AE5', protocol: 'NEC', frequency: 38000 },
    up:         { name: 'Haut',       code: 'E0E006F9', protocol: 'NEC', frequency: 38000 },
    down:       { name: 'Bas',        code: 'E0E08679', protocol: 'NEC', frequency: 38000 },
    left:       { name: 'Gauche',     code: 'E0E0A659', protocol: 'NEC', frequency: 38000 },
    right:      { name: 'Droite',     code: 'E0E046B9', protocol: 'NEC', frequency: 38000 },
  }
};

// Exemple LG
export const LG: TVBrand = {
  brand: 'LG',
  commands: {
    power:      { name: 'Power',      code: '20DF10EF', protocol: 'NEC', frequency: 38000 },
    volumeUp:   { name: 'Vol+',       code: '20DF40BF', protocol: 'NEC', frequency: 38000 },
    volumeDown: { name: 'Vol-',       code: '20DFC03F', protocol: 'NEC', frequency: 38000 },
    channelUp:  { name: 'CH+',        code: '20DF00FF', protocol: 'NEC', frequency: 38000 },
    channelDown:{ name: 'CH-',        code: '20DF807F', protocol: 'NEC', frequency: 38000 },
    mute:       { name: 'Mute',       code: '20DF906F', protocol: 'NEC', frequency: 38000 },
    source:     { name: 'Source',     code: '20DFD02F', protocol: 'NEC', frequency: 38000 },
    menu:       { name: 'Menu',       code: '20DF22DD', protocol: 'NEC', frequency: 38000 },
    ok:         { name: 'OK',         code: '20DF44BB', protocol: 'NEC', frequency: 38000 },
    back:       { name: 'Back',       code: '20DF14EB', protocol: 'NEC', frequency: 38000 },
    up:         { name: 'Haut',       code: '20DF02FD', protocol: 'NEC', frequency: 38000 },
    down:       { name: 'Bas',        code: '20DF827D', protocol: 'NEC', frequency: 38000 },
    left:       { name: 'Gauche',     code: '20DFE01F', protocol: 'NEC', frequency: 38000 },
    right:      { name: 'Droite',     code: '20DF609F', protocol: 'NEC', frequency: 38000 },
  }
};

export const ALL_BRANDS: TVBrand[] = [SAMSUNG, LG];