import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const host = request.headers.get('host') || '';

  // Evitar reescribir recursos estáticos, api o rutas internas
  if (
    url.pathname.startsWith('/_next') ||
    url.pathname.startsWith('/api') ||
    url.pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // Comprobar dominio de origen
  if (host.includes('jowhalthacademy.com') || host.includes('local.jowhalthacademy.com')) {
    // Redirigir internamente al folder de la academia
    url.pathname = `/jowhalthacademy${url.pathname}`;
    return NextResponse.rewrite(url);
  }

  if (host.includes('waltherparrado.com') || host.includes('local.waltherparrado.com')) {
    // Redirigir internamente al folder del sitio personal
    url.pathname = `/waltherparrado${url.pathname}`;
    return NextResponse.rewrite(url);
  }

  // Comportamiento por defecto
  return NextResponse.next();
}

// Configurar paths en los que se ejecuta el proxy
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
