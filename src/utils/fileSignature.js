/**
 * Verificación por firma binaria (magic bytes) para garantizar que el contenido real
 * del archivo corresponde únicamente a JPG/JPEG o PNG, rechazando videos camuflados
 * u otros formatos renombrados.
 */

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function isJpegSignature(buffer) {
  return Buffer.isBuffer(buffer) && buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
}

function isPngSignature(buffer) {
  return Buffer.isBuffer(buffer) && buffer.length >= 8 && buffer.subarray(0, 8).equals(PNG_SIGNATURE);
}

function detectVideoSignature(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 12) return null;

  // ISO Base Media File Format: MP4, MOV, M4V, 3GP (bytes 4..7 == 'ftyp')
  if (buffer.subarray(4, 8).toString('ascii') === 'ftyp') {
    return 'video/mp4-o-mov';
  }

  // WebM / Matroska MKV (EBML header: 1A 45 DF A3)
  if (buffer[0] === 0x1a && buffer[1] === 0x45 && buffer[2] === 0xdf && buffer[3] === 0xa3) {
    return 'video/webm-o-mkv';
  }

  // AVI ('RIFF'....'AVI ')
  if (buffer.subarray(0, 4).toString('ascii') === 'RIFF' && buffer.subarray(8, 12).toString('ascii') === 'AVI ') {
    return 'video/avi';
  }

  // FLV ('FLV')
  if (buffer.subarray(0, 3).toString('ascii') === 'FLV') {
    return 'video/flv';
  }

  // ASF / WMV
  const asfHeader = Buffer.from([0x30, 0x26, 0xb2, 0x75, 0x8e, 0x66, 0xcf, 0x11]);
  if (buffer.length >= 8 && buffer.subarray(0, 8).equals(asfHeader)) {
    return 'video/wmv';
  }

  return null;
}

/**
 * Devuelve { valid: true, detectedMime, extension } o { valid: false, isVideo, detectedType }.
 */
function inspectImageSignature(buffer) {
  if (isJpegSignature(buffer)) {
    return { valid: true, detectedMime: 'image/jpeg', extension: 'jpg' };
  }
  if (isPngSignature(buffer)) {
    return { valid: true, detectedMime: 'image/png', extension: 'png' };
  }

  const videoType = detectVideoSignature(buffer);
  if (videoType) {
    return { valid: false, isVideo: true, detectedType: videoType };
  }

  return { valid: false, isVideo: false, detectedType: 'unknown' };
}

module.exports = {
  inspectImageSignature
};
