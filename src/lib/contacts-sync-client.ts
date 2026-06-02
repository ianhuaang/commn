/**
 * Client-side contact sync. Uses Contact Picker API where supported (mobile Chrome),
 * otherwise falls back to demo hashes for development.
 */

const DEMO_HASHES = [
  "demo_hash_90001",
  "demo_hash_90002",
  "demo_hash_90003",
];

type ContactPickerContact = { tel?: string[] };

declare global {
  interface Navigator {
    contacts?: {
      select(properties: string[], options?: { multiple?: boolean }): Promise<ContactPickerContact[]>;
    };
  }
}

async function hashPhoneClient(phone: string): Promise<string> {
  const normalized = phone.replace(/\D/g, "");
  const data = new TextEncoder().encode(`+${normalized}`);
  const buf = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function syncContactsFromDevice(): Promise<{
  hashes: string[];
  message: string;
}> {
  if (typeof navigator !== "undefined" && navigator.contacts?.select) {
    const contacts = await navigator.contacts.select(["tel"], { multiple: true });
    const hashes: string[] = [];
    for (const c of contacts) {
      for (const tel of c.tel ?? []) {
        if (tel) hashes.push(await hashPhoneClient(tel));
      }
    }
    if (hashes.length === 0) {
      throw new Error("No phone numbers found in selected contacts.");
    }
    return {
      hashes: [...new Set(hashes)],
      message: `Synced ${hashes.length} contact numbers securely.`,
    };
  }

  // Fallback: server will apply demo hashes when contactsSynced flag is set
  return {
    hashes: DEMO_HASHES,
    message:
      "Contact Picker not available in this browser — use demo sync or open on mobile Chrome.",
  };
}
