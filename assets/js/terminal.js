(() => {
  const out = document.getElementById('termOut');
  const form = document.getElementById('termForm');
  const input = document.getElementById('termIn');
  if (!out) return;

  const sites = {
    downtown: 'https://downtownroleplay.com.br/',
    pingou: 'https://pingou.oepifaniodev.workers.dev',
    dash: 'https://www.dashplayer.com.br/',
  };
  const link = (texto, url) => ({ texto, url });
  const comandos = {
    help: () => ['whoami     quem eu sou', 'projetos   o que construí', 'abrir X    abre downtown, pingou ou dash',
      'stack      o que uso', 'sobre      minha história', 'contato    fale comigo', 'clear      limpa a tela'],
    whoami: () => ['Lucas Epifanio', 'Servidores RedM/FiveM, bots, sites e sistemas.'],
    projetos: () => [link('downtown/   servidor RedM, site e sistema interno', sites.downtown),
      link('pingou/     Pix e ferramentas para lives (protótipo)', sites.pingou),
      link('dash/       painel do jogador FiveM/RedM', sites.dash),
      'catimbo/    bot de Discord (código privado)'],
    stack: () => ['linguagens  JavaScript, TypeScript, Lua, Python, SQL', 'front       React, Refine, HTML, CSS',
      'back        Node.js, Express', 'dados       MySQL, PostgreSQL, SQLite', 'nuvem       Cloudflare'],
    sobre: () => ['Analista de dados por formação, desenvolvedor por escolha.',
      'Gosto de transformar problema complicado em solução simples.'],
    contato: () => [link('discord     epifanio', 'https://discord.com/users/362379800326832128'),
      link('instagram   @lucasepi', 'https://www.instagram.com/lucasepi/'),
      link('linkedin    Lucas Epifanio', 'https://www.linkedin.com/in/lucas-epifanio-1690303b5/'),
      link('github      oepifanio', 'https://github.com/oepifanio')],
  };

  function linha(conteudo, classe) {
    const div = document.createElement('div');
    if (classe) div.className = classe;
    if (typeof conteudo === 'string') div.textContent = conteudo;
    else {
      const a = document.createElement('a');
      a.href = conteudo.url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = conteudo.texto;
      div.appendChild(a);
    }
    out.appendChild(div);
  }

  function rodar(texto) {
    const limpo = texto.trim().toLowerCase();
    if (!limpo) return;
    if (limpo === 'clear') { out.textContent = ''; return; }
    linha('$ ' + limpo, 'term-cmd');
    const [nome, alvo] = limpo.split(/\s+/);
    if (nome === 'abrir' && Object.hasOwn(sites, alvo || '')) {
      linha('abrindo ' + alvo + '...');
      window.open(sites[alvo], '_blank', 'noopener');
    } else if (Object.hasOwn(comandos, nome)) comandos[nome]().forEach((l) => linha(l));
    else linha('comando não encontrado: ' + nome + '. Digite help.', 'term-erro');
    out.scrollTop = out.scrollHeight;
  }

  form.addEventListener('submit', (e) => { e.preventDefault(); rodar(input.value); input.value = ''; });
  document.querySelectorAll('[data-cmd]').forEach((b) => b.addEventListener('click', () => rodar(b.dataset.cmd)));
  rodar('whoami');
  rodar('projetos');
})();
