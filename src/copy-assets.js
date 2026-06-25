const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\madfe\\Downloads\\waltherparrado_media_webp';
const destDir = path.join(__dirname, '..', 'public');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

const filesToCopy = [
  { src: 'foto-de-perfil-de-walther-parrado.webp', dest: 'walther-perfil.webp' },
  { src: 'walther-7.webp', dest: 'walther-hero.webp' },
  { src: 'mi-primera-vez-en-la-politica.webp', dest: 'blog-politica.webp' },
  { src: 'mpulsando-el-desarrollo-de-Sincelejo.webp', dest: 'blog-desarrollo.webp' },
  { src: 'Portada-colunmnas-2.webp', dest: 'columna-sincelejo.webp' },
  { src: 'EL-HERALDO.webp', dest: 'media-heraldo.webp' },
  { src: 'PERIODICO-EL-SUCRENO.webp', dest: 'media-sucreno.webp' },
  { src: 'periodico-el-meridiano-de-sucre.webp', dest: 'media-meridiano.webp' }
];

console.log('Copiando assets...');

filesToCopy.forEach(file => {
  const srcPath = path.join(srcDir, file.src);
  const destPath = path.join(destDir, file.dest);

  try {
    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, destPath);
      console.log(`✅ Copiado: ${file.src} -> ${file.dest}`);
    } else {
      console.warn(`⚠️ Archivo de origen no encontrado: ${srcPath}`);
    }
  } catch (err) {
    console.error(`❌ Error al copiar ${file.src}:`, err.message);
  }
});

console.log('Proceso finalizado.');
