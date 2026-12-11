const MAP: Record<string, string> = {
  "auth/invalid-email": "Email manzil noto'g'ri.",
  "auth/user-disabled": "Bu hisob bloklangan.",
  "auth/user-not-found": "Email yoki parol noto'g'ri.",
  "auth/wrong-password": "Email yoki parol noto'g'ri.",
  "auth/invalid-credential": "Email yoki parol noto'g'ri.",
  "auth/email-already-in-use": "Bu email bilan hisob allaqachon mavjud.",
  "auth/weak-password": "Parol juda oddiy — kamida 8 belgi kiriting.",
  "auth/too-many-requests": "Juda ko'p urinish. Birozdan keyin qayta urining.",
  "auth/network-request-failed": "Internet aloqasi bilan muammo.",
  "auth/missing-password": "Parolni kiriting.",
};

export function authErrorMessage(e: unknown): string {
  const code = (e as { code?: string })?.code ?? "";
  return MAP[code] ?? (e instanceof Error ? e.message : "Noma'lum xato");
}
