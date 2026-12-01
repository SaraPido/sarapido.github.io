// header and footer are the same on every page, so they live here

const PAGES = [
  ['about.html', 'About'],
  ['activities.html', 'Research'],
  ['publications.html', 'Publications'],
  ['cv.html', 'CV'],
];

function header() {
  const current = location.pathname.split('/').pop() || 'index.html';

  const links = PAGES.map(([href, label]) => {
    const active = href === current ? ' class="active" aria-current="page"' : '';
    return `<a href="${href}"${active}>${label}</a>`;
  }).join('\n');

  return `
    <header class="site-header">
      <nav class="nav wrap" aria-label="Main">
        <a href="index.html" class="logo">Sara Pidò</a>
        <div class="nav-links">
          ${links}
          <a href="mailto:sarapido95@gmail.com" class="btn btn-outline">Get in touch</a>
        </div>
      </nav>
    </header>`;
}

function footer() {
  return `
    <footer class="site-footer">
      <div class="wrap">
        <h2>Let's talk.</h2>
        <p>Research collaborations, speaking invitations, applied AI projects: I'm always happy to chat.</p>
        <div class="contacts">
          <a class="btn" href="mailto:sarapido95@gmail.com">sarapido95@gmail.com</a>
          <a class="btn" href="https://linkedin.com/in/sara-pido" target="_blank" rel="noopener">LinkedIn</a>
          <a class="btn" href="https://scholar.google.com/citations?user=M_SrptEAAAAJ&hl=en" target="_blank" rel="noopener">Google Scholar</a>
          <a class="btn" href="https://github.com/SaraPido" target="_blank" rel="noopener">GitHub</a>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} Sara Pidò</span>
          <span>Milan, Italy</span>
        </div>
      </div>
    </footer>`;
}

document.getElementById('nav-container').innerHTML = header();
document.getElementById('footer-container').innerHTML = footer();
