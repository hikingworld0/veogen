
export enum AspectRatio {
  SixteenNine = '16:9',
  NineSixteen = '9:16',
}

export enum Resolution {
  HD = '720p',
  FullHD = '1080p',
}

export interface VideoOptions {
  aspectRatio: AspectRatio;
  enableSound: boolean;
  resolution: Resolution;
}

export interface ImageFile {
  preview: string;
  base64: string;
  mimeType: string;
}
