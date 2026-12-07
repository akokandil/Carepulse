export { cn } from "cn"


export const convertFileToUrl = (file: File) => URL.createObjectURL(file)

export const parseStringify = (value: unknown) =>
  JSON.parse(JSON.stringify(value))

export function encryptKey(passkey:string) {
  return btoa(passkey)
}

export function decryptKey(passkey:string) {
  return atob(passkey);
}

export const formatDateTime = (dateString: Date | string) => {
  const dateTimeOptions: Intl.DateTimeFormatOptions = {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "numeric",
    hour12: true,
  }

  return {
    dateTime: new Date(dateString).toLocaleString("en-US", dateTimeOptions),
  }
}