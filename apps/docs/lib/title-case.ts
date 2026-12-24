export const titleCase = (value: string) =>
  value.replace(/(^|-)(\w)/g, (_, dash, letter) => `${dash && " "}${letter.toUpperCase()}`).replace(/\bOtp\b/, "OTP");
