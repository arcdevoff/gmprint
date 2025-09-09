import crypto from 'crypto';

export function checkSignatureEnot(req, res, next) {
  const signature = req.headers['x-api-sha256-signature'];
  const hookBody = req.body;

  const sortedHookJson = JSON.stringify(hookBody, Object.keys(hookBody).sort(), 2);
  const calcSign = crypto
    .createHmac('sha256', process.env.ENOT_SECRET_KEY)
    .update(sortedHookJson)
    .digest('hex');

  if (!crypto.timingSafeEqual(Buffer.from(signature, 'hex'), Buffer.from(calcSign, 'hex'))) {
    return res.sendStatus(500);
  }

  return next();
}
