// Función para combinar clases CSS (implementación simple sin clsx)
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

// Función para capitalizar la primera letra
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Función para formatear números con ceros a la izquierda
export function formatPokemonNumber(num: number, padding: number = 3): string {
  return num.toString().padStart(padding, '0');
}

// Función para generar un color aleatorio
export function generateRandomColor(): string {
  const colors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FECA57',
    '#FF9FF3', '#54A0FF', '#5F27CD', '#00D2D3', '#FF9F43'
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

// Función para convertir altura/peso de la API
export function formatHeight(decimeters: number): string {
  const meters = decimeters / 10;
  return `${meters} m`;
}

export function formatWeight(hectograms: number): string {
  const kilograms = hectograms / 10;
  return `${kilograms} kg`;
}

// Función para extraer ID de URL de la API
export function extractIdFromUrl(url: string): number {
  const matches = url.match(/\/(\d+)\/$/);
  return matches ? parseInt(matches[1], 10) : 0;
}

// Función para debounce (útil para búsquedas)
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

// Función para manejar errores de la API
export function handleApiError(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  return 'Ha ocurrido un error desconocido';
}

// Función para validar URLs de imágenes
export function isValidImageUrl(url: string): boolean {
  try {
    const parsedUrl = new URL(url);
    return parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:';
  } catch {
    return false;
  }
}