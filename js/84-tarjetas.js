'use strict';
/* ============ Tarjetas: dibujos de las cartas y su sección del Pasaporte ============
   Las cartas se definen en 84-mascotas.js (MAZO). save.cards = { id: veces que la elegiste }. Los dibujos usan la paleta de los souvenirs (SOUV_C). */
{
  const DIB = {
    resorte: '...oo.oo... ...oo.oo... .oo.....oo. .oo.ooo.oo. ...ooooo... ...ooooo... ..aaaaaaa.. ..wwwwa.... ....awwww.. ..wwwwa.... ....awwww.. ..aaaaaaa..',
    panza: '..........o..o o.........oooo o....ooooookok .o.ooooooooooo ..ooooooooowwo ..owwwwwwwwwo. ssssssssssssss .w..ww....w...',
    nube: '......y...... .....yyy..... ....yyyyy.... ......y...... ......y...... ....www...... ..wwwwwww.... .wwwwwwwwww.. wwwwwwwwwwwww .sssssssssss.',
    caparazon: '....ggggg.... ..ggGggGggg.. .ggGhhhhGggg. .gGhhGGhhGgg. ggGhGggGhGggg gGGhGggGhGGgg .gghhGGhhggg. eeeeeeeeeeeee .ttttttttttt.',
    ronroneo: '.rrr...rrr. rlrrr.rrrrr rlrrrrrrrrR rrrrrwrrrrR wwwrwwwrwww .rrwrrwwrR. ..rrrrrrR.. ...rrrrR... ....rrR.... .....R.....',
    burbuja: '...sssss... .ssBBBBBss. .sBwBBBBBs. sBBoBBBoBBs sBBooBooBBs sBBoooooBBs sBBokokoBBs sBBowwwoBBs .sBBoooBBs. .ssBBBBBss. ...sssss...',
    puas: 'o....o....o .o.o.o.o.o. ..ooooooo.. .oowwowwoo. ooowkokwooo .ooooPoooo. .ooowwwooo. ..ooooooo.. .o.o.o.o.o. o....o....o',
    rugido: '..YYYYYYY.. .YYyyyyyYY. YYyyyyyyyYY YyykyyykyyY YyyyyTyyyyY YyykkkkkyyY YyykwkwkyyY YYykrrrkyYY .YYykkkyYY. ..YYYYYYY..',
    rayo: '.....yyyy ....yyyy. ...yyyy.. ..yyyyyyy .yyyyyyY. ....yyY.. ...yyY... ..yyY.... ..yY..... .yY......',
    chanchito: '......yy..... .....ycyY.... ....ppyypp... ..pppkkkpppp. .pppppppppkpp PpppppppppppP .ppppppppppPP .PPPppppPPPP. ..PP....PP...',
    mochila: '...nnnnn... ..n.....n.. .ooooooooo. ooooooooooO oOOOyyyOOOO ooooooooooO ooyyyyyyyoO ooyccccyYoO ooyYYYYYYoO .OOOOOOOOO.',
    regalo: '..rr...rr.. .r..r.r..r. ..rrrrrrr.. bbbbyyybbbb bbbbyyybbbb BBBBYYYBBBB .sbbyyybbB. .sbbyyybbB. .sbbyyybbB. .BBBYYYBBB.',
    frutero: '...GGhhGG.... ..GhGhhGhG... .GhGhhhhGhG.. .GhGhhhhGhGg. .GhGrrrrrrrrr ..GhrrkrrkrrR ...GhrrrkrrR. ....gwrrrrwg. .....gggggg..',
    aji: '........gg. .......gG.. .....rrrr.. ....rlrrrr. ....rlrrrR. ...rrrrrrR. ...rrrrrR.. ..rrrrrR... .rrrrRR.... rrrRR...... rR.........'
  };
  for (const id in DIB) ITEMS[id] = () => { const f = DIB[id].split(' '); return S(f[0].length, f.length, () => f.forEach((r, y) => { for (let x = 0; x < r.length; x++) if (r[x] !== '.') P(x, y, SOUV_C[r[x]]); })); };

  const css = document.createElement('style'); css.textContent = `
#stamps.cards{grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-auto-rows:max-content}
@media(min-aspect-ratio:6/5){#stamps.cards{grid-template-columns:repeat(3,minmax(0,1fr))!important}}
#stamps.cards .albumHint{grid-column:1/-1;border:0;display:block;text-align:center}
#stamps.cards .mazo{--c:#9074ab;position:relative;align-content:start;gap:5px;padding:0 7px 9px;text-align:center;overflow:hidden;color:#fff5db;background:#2f1b4d;border:3px solid var(--c);border-radius:8px}
#stamps.cards .mazo .cinta{width:calc(100% + 14px);margin:0 -7px 3px;padding:3px 0;background:var(--c);color:#2b1838;font-size:11px}
#stamps.cards .mazo .hueco{display:grid;place-items:center;width:62px;height:54px;background:#1c1036;box-shadow:inset 0 3px #0d0620,inset 0 -2px #5a3f86}
#stamps.cards .mazo b{font-size:14px;line-height:1.15}#stamps.cards .mazo small{opacity:1;color:#ddd0f2;line-height:1.25}
#stamps.cards .mazo .veces{align-self:end;color:#ffe07b}
#stamps.cards .mazo.falta{background:#24143c;border-style:dashed}#stamps.cards .mazo.falta .cinta{opacity:.6}`;
  document.head.append(css);

  bookCards = function () {
    bookTabs(6); const box = $('stamps'), li = LANG === 'en' ? 1 : LANG === 'pt' ? 2 : 0, have = save.cards || {}, n = MAZO.CARDS.filter(c => have[c.id]).length;
    $('bookName').textContent = words280('Tarjetas', 'Cards', 'Cartas') + ' · ' + n + ' / ' + MAZO.CARDS.length;
    box.append(atlasEl('section', words280('Al cruzar un portal elegís una mejora para esa partida. Acá quedan las que ya probaste.', 'Crossing a portal lets you choose an upgrade for that run. The ones you have tried are kept here.', 'Ao atravessar um portal, você escolhe uma melhoria para essa partida. Aqui ficam as que você já experimentou.'), 'albumHint'));
    for (const c of [...MAZO.CARDS].sort((a, b) => !have[a.id] - !have[b.id])) {
      const got = have[c.id], [color, ...kind] = MAZO.KIND[MAZO.KIND_OF[c.id]], el = atlasEl('div', '', got ? 'mazo' : 'mazo falta'), hueco = atlasEl('span', '', 'hueco'); el.style.setProperty('--c', color);
      hueco.append(bigCanvas(got ? itemSpr(c.ic) : tinted(itemSpr(c.ic), '#4a3470', 1), 3));
      el.append(atlasEl('span', kind[li], 'cinta'), hueco, atlasEl('b', got ? c.n[li] : '???'), atlasEl('small', got ? c.d[li] : words280('Todavía no la elegiste', 'Not chosen yet', 'Você ainda não a escolheu')));
      if (got) el.append(atlasEl('small', got === 1 ? words280('Elegida 1 vez', 'Chosen once', 'Escolhida 1 vez') : words280('Elegida ' + got + ' veces', 'Chosen ' + got + ' times', 'Escolhida ' + got + ' vezes'), 'veces'));
      box.append(el);
    }
  };
}
