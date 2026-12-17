// Tables 2 and 3. Each row gives AUC, IoU, F1, BitAcc for editing alone, then with degradation.
// SD rows follow SD-Inpaint, BrushNet, LaMA and splicing. FLUX rows are macro averages.
// PAI reports image-level accuracy and TruFor has no payload. Both BitAcc fields are omitted.
const benchmark = {
  sd: {
    'Proposed': [
      [0.997, 0.944, 0.971, 0.995, 0.971, 0.849, 0.912, 0.957],
      [0.999, 0.961, 0.980, 0.995, 0.981, 0.878, 0.930, 0.959],
      [0.999, 0.950, 0.974, 0.997, 0.973, 0.857, 0.916, 0.964],
      [0.999, 0.948, 0.973, 0.993, 0.981, 0.872, 0.927, 0.954],
    ],
    'TAG-WM': [
      [0.962, 0.842, 0.913, 0.966, 0.754, 0.543, 0.670, 0.866],
      [0.973, 0.867, 0.928, 0.988, 0.882, 0.718, 0.826, 0.896],
      [0.967, 0.843, 0.914, 0.989, 0.770, 0.549, 0.674, 0.899],
      [0.976, 0.882, 0.937, 0.986, 0.769, 0.553, 0.677, 0.891],
    ],
    'PAI': [
      [0.906, 0.834, 0.909, null, 0.780, 0.693, 0.811, null],
      [0.956, 0.891, 0.942, null, 0.831, 0.750, 0.851, null],
      [0.964, 0.907, 0.951, null, 0.820, 0.738, 0.839, null],
      [0.946, 0.873, 0.932, null, 0.823, 0.737, 0.843, null],
    ],
    'GenPTW': [
      [0.691, 0.501, 0.643, 0.857, 0.764, 0.674, 0.789, 0.830],
      [0.993, 0.904, 0.944, 0.948, 0.815, 0.656, 0.768, 0.883],
      [0.996, 0.807, 0.879, 0.947, 0.843, 0.579, 0.691, 0.892],
      [0.993, 0.896, 0.938, 0.944, 0.823, 0.662, 0.770, 0.881],
    ],
    'EditGuard': [
      [0.500, 0.500, 0.643, 0.500, 0.524, 0.500, 0.643, 0.501],
      [0.998, 0.960, 0.979, 0.949, 0.666, 0.500, 0.643, 0.686],
      [0.999, 0.930, 0.961, 0.949, 0.619, 0.500, 0.643, 0.679],
      [0.996, 0.960, 0.979, 0.947, 0.632, 0.500, 0.643, 0.685],
    ],
    'TruFor': [
      [0.587, 0.069, 0.113, null, 0.575, 0.080, 0.128, null],
      [0.743, 0.132, 0.194, null, 0.643, 0.092, 0.143, null],
      [0.744, 0.125, 0.180, null, 0.532, 0.045, 0.070, null],
      [0.994, 0.965, 0.980, null, 0.930, 0.756, 0.802, null],
    ],
  },
  flux: {
    'Proposed': [
      [0.990, 0.929, 0.960, 0.951, 0.946, 0.838, 0.905, 0.837],
    ],
    'TAG-WM': [
      [0.957, 0.841, 0.908, 0.910, 0.883, 0.778, 0.870, 0.768],
    ],
  },
};

// SD2.1, Table 1. Generation quality: lower FID and higher CLIPScore are better.
// Table 1 reports ROC-AUC / TPR at 0.1% FPR for clean images and the mean over nine distortions.
// TPR is stored as a fraction and displayed as a percentage.
// LPIPS is a paired perceptual distance. Embedding strategies limit comparisons across methods.
const quality = [
  { name: 'None',      fid: 71.84, clip: 0.3543, cleanAuc: null, cleanTpr: null, auc: null,   tpr: null, lpips: null },
  { name: 'GS',        fid: 71.54, clip: 0.3543, cleanAuc: 1.00, cleanTpr: 1.00, auc: 0.9906, tpr: 0.8960, lpips: 0.7524 },
  { name: 'TreeRing',  fid: 72.17, clip: 0.3523, cleanAuc: 1.00, cleanTpr: 1.00, auc: 0.9168, tpr: 0.4509, lpips: 0.5033 },
  { name: 'TAG-WM',    fid: 71.92, clip: 0.3553, cleanAuc: 1.00, cleanTpr: 1.00, auc: 0.9894, tpr: 0.9033, lpips: 0.7535 },
  { name: 'EditGuard', fid: 71.97, clip: 0.3529, cleanAuc: 1.00, cleanTpr: 1.00, auc: 0.7297, tpr: 0.3269, lpips: 0.0106 },
  { name: 'GenPTW',    fid: 71.86, clip: 0.3544, cleanAuc: 1.00, cleanTpr: 1.00, auc: 0.9494, tpr: 0.8740, lpips: 0.0107 },
  { name: 'PAI',       fid: 71.97, clip: 0.3536, cleanAuc: 1.00, cleanTpr: 1.00, auc: 0.9976, tpr: 0.9504, lpips: 0.7527 },
  { name: 'Proposed',  fid: 71.23, clip: 0.3547, cleanAuc: 1.00, cleanTpr: 1.00, auc: 0.9984, tpr: 0.9571, lpips: 0.7523 }
];
