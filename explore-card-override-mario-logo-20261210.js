(function () {
  'use strict';
  if (window.__neoSimpleGameUIV28) return;
  window.__neoSimpleGameUIV28 = true;

  var FIRST_TITLE = 'VS IMPOSTOR: LEGACY';
  var SECOND_TITLE = 'Vs Sonic.exe(2.0-4.0)';
  var THIRD_TITLE = 'Vs Accelerant Hank';
  var FOURTH_TITLE = 'Vs Impostor';
  var FIFTH_TITLE = 'Vs Tricky';
  var SIXTH_TITLE = 'Vs Tricky:Clowned Out';
  var SEVENTH_TITLE = 'Suggestions?';
  var SUGGESTIONS_TITLE = 'Suggestions';
  var SUGGESTIONS_IMAGE = '/assets/suggestions.png';
  var CUPHEAD_TITLE = 'Cuphead';
  var CUPHEAD_THUMBNAIL = '/assets/cupheadbanner.png';
  var CUPHEAD_ICON = '/assets/cupheadicon.png';
  var EAGLERCRAFT_TITLE = 'Minecraft';
  var EAGLERCRAFT_THUMBNAIL = '/assets/Minecraft(eaglercraft)thumbnail.jpg';
  var EAGLERCRAFT_ICON = '/assets/minecraft(eaglercraft)logo.png';
  var MINECRAFT_SELECTION_IMAGE = '/assets/Minecraft(eaglercraft)selection.png';
  var EAGLERCRAFT_BASE_GAME_URL = '/game/Eaglercraft%2026.2.html';
  var MINECRAFT_PE_TITLE = 'Minecraft Pocket Edition';
  var MINECRAFT_PE_THUMBNAIL = '/assets/MCPE%20thumbnail.jpeg';
  var MINECRAFT_PE_ICON = '/assets/MCPELogo.png';
  var MINECRAFT_PE_GAME_URL = '/game/Minecraft%20Pocket%20Edition.html';
  var VS_REWRITE_TITLE = 'Vs. Rewrite';
  var VS_REWRITE_THUMBNAIL = '/assets/VsRewriteRound2Banner.webp';
  var VS_REWRITE_ICON = '/assets/VsRewritelogo.png';
  var VS_FLEETWAY_TITLE = 'Vs. Fleetway';
  var VS_FLEETWAY_THUMBNAIL = '/assets/Vsfleetway.png';
  var VS_FLEETWAY_ICON = '/assets/VSfleetway.png';
  var VS_FLEETWAY_GAME_URL = '/game/Friday%20Night%20Funkin%27_%20Chaos%20Nightmare%20-%20Sonic%20Vs.%20Fleetway.html';
  var WEDNESDAY_TITLE = "Wednesday's Infidelity";
  var WEDNESDAY_THUMBNAIL = "/assets/Wednesday%27sinfidelitybanner.png";
  var WEDNESDAY_ICON = '/assets/Wilogo.png';
  var WEDNESDAY_GAME_URL = '/game/Friday%20Night%20Funkin%E2%80%99%20Wednesday%27s%20Infidelity.html';
  var BUCKSHOT_TITLE = 'Buckshot Roulette';
  var BUCKSHOT_THUMBNAIL = '/assets/%20Buckshotroulettebanner.webp';
  var BUCKSHOT_ICON = '/assets/buckshotlogo.webp';
  var BUCKSHOT_GAME_URL = '/game/Buckshot%20Roulette.html';
  var CLOVER_PIT_TITLE = 'Clover Pit';
  var CLOVER_PIT_THUMBNAIL = '/assets/cloverpitbanner.webp';
  var CLOVER_PIT_ICON = '/assets/cloverpitlogo.png';
  var CLOVER_PIT_GAME_URL = '/game/Clover%20Pit.html';
  var INDIE_CROSS_TITLE = 'Indie Cross';
  var INDIE_CROSS_THUMBNAIL = '/assets/Indircrossthumbnail.png';
  var INDIE_CROSS_ICON = '/assets/indiecrossfnflogo.jpg';
  var INDIE_CROSS_GAME_URL = "/game/Friday%20Night%20Funkin%27_%20Indie%20Cross.html";
  var MARIO_MADNESS_TITLE = "Mario's Madness";
  var MARIO_MADNESS_THUMBNAIL = '/assets/MariosMadnessV2Banner.webp';
  var MARIO_MADNESS_ICON = '/assets/Mariosmadnesslogo.webp';
  var MARIO_MADNESS_GAME_URL = "/game/Friday%20Night%20Funkin%27_%20Mario%27s%20Madness.html";
  var VS_KAPI_TITLE = 'Vs Kapi';
  var VS_KAPI_THUMBNAIL = '/assets/vskapibanner.png';
  var VS_KAPI_ICON = '/assets/vskapilogo.png';
  var VS_KAPI_GAME_URL = '/game/Friday%20Night%20Funkin%20VS.%20KAPI.html';
  var SONIC_MANIA_TITLE = 'Sonic Mania';
  var SONIC_MANIA_THUMBNAIL = '/assets/sonicmaniaplusbanner.png';
  var SONIC_MANIA_ICON = '/assets/sonicmaniaplusicon.png';
  var SONIC_MANIA_GAME_URL = '/game/Sonic%20Mania.html';
  var ULTRAKILL_TITLE = 'ULTRAKILL';
  var ULTRAKILL_THUMBNAIL = '/assets/Ultrakillthumbnail.png';
  var ULTRAKILL_ICON = '/assets/ultrakillicon.png';
  var ULTRAKILL_GAME_URL = '/game/ULTRAKILL.html';
  var TRICKY_ICON_URL = '/assets/Vstrickylogo.png?v=1';
  var SECOND_IMAGE = '/assets/Vs.exe.png?v=1';
  var VIEWER_TITLE = 'VS Impostor:Legacy';
  var SONIC_VIEWER_TITLE = 'Vs Sonic.exe(2.0-4.0)';
  var SONIC_UNOFFICIAL_TITLE = 'Sonic.EXE Unofficial';
  var SONIC_ICON_URL = 'https://raw.githubusercontent.com/Redev325/Neo-websitebrowser/main/assets/Vs.sonic.exe.png';
  var HANK_ICON_URL = '/VsAccHank.png';
  var HANK_THUMBNAIL_URL = '/assets/vs-accelerant-hank-original.png?v=1';
  var IMPOSTOR_ICON_URL = 'https://raw.githubusercontent.com/Redev325/Neo-websitebrowser/main/assets/V4icon.png';
  var FIRST_IMAGE = '/assets/impostorlegacyfnfmod.jpeg';
  var ICON_URL = 'https://plain-enam-prod-public.komododecks.com/202609/17/Ap8nvejCSQjcy3kMXAbE/image.png';
  var GAME_URL = 'https://impostorlegacy.from-mm.dev/';
  var HANK_GAME_URL = 'https://accelerant.nxtdev.xyz/';
  var SONIC_OLD_BUILD_URL = 'https://sonicexeold.pntr.dev/';
  var SONIC_RESTORED_BUILD_URL = 'https://sonicexerestored.pntr.dev/';
  var SELECTED_GAME_KEY = 'neo-selected-game';

  function leaf(el) { return el && !el.children.length ? String(el.textContent || '').trim() : ''; }
  function exactText(el) { return el ? String(el.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
  function isExplorePage() { return /^\/Explore\/?$/i.test(location.pathname); }
  function visible(el) {
    if (!el) return false;
    var r = el.getBoundingClientRect(), s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.display !== 'none' && s.visibility !== 'hidden';
  }
  function cardFromTitle(title) {
    var node = title;
    for (var i = 0; i < 12 && node; i++, node = node.parentElement) {
      if (!node.querySelectorAll) continue;
      var previews = node.querySelectorAll('.aspect-video');
      // A card has one preview. If an ancestor contains several previews,
      // it is a shared list/grid and must never receive a card click handler.
      if (previews.length === 1) return node;
    }
    // Fail closed rather than accidentally treating a page/list wrapper as a card.
    return null;
  }
  function isLikelyExploreCard(card) {
    if (!card) return false;
    var r = card.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return false;
    // Keep the full-screen game viewer out of the card scanner.
    if (r.width >= window.innerWidth * 0.80 || r.height >= window.innerHeight * 0.65) return false;
    return true;
  }
  function getGameKeyFromTitle(value) {
    var title = String(value || '').replace(/\s+/g, ' ').trim();
    var lower = title.toLowerCase();
    // Strip the standard legacy suffix so every placeholder keeps its identity
    // whether its source label is plain or includes "Featured Game".
    var base = lower.replace(/\s*[—–-]\s*featured\s+game$/i, '').trim();

    if (base === FIRST_TITLE.toLowerCase() || base === 'placeholder 1') return 'impostor';
    if (base === SECOND_TITLE.toLowerCase() || base === 'placeholder 2') return 'sonic';
    if (base === THIRD_TITLE.toLowerCase() || base === 'placeholder 3') return 'hank';
    if (base === FOURTH_TITLE.toLowerCase() || base === 'neo game 004' ||
        base === 'neo game 4' || base === 'placeholder 004') return 'vs-impostor';
    if (base === FIFTH_TITLE.toLowerCase() || base === 'placeholder 005') return 'tricky';
    if (base === SIXTH_TITLE.toLowerCase() || base === 'placeholder 006') return 'tricky-clowned-out';
    if (base === 'placeholder 008' || base === 'fnf bloodbath') return 'bloodbath';
    if (base === 'placeholder 009' || base === CUPHEAD_TITLE.toLowerCase()) return 'cuphead';
    if (base === 'placeholder 010' || base === EAGLERCRAFT_TITLE.toLowerCase() || base === 'minecraft (eaglercraft)' || base === 'eaglercraft') return 'minecraft-eaglercraft';
    if (base === 'placeholder 021' || base === 'placeholder 21' || base === MINECRAFT_PE_TITLE.toLowerCase() || base === 'minecraft pe') return 'minecraft-pe';
    if (base === 'placeholder 011' || base === VS_REWRITE_TITLE.toLowerCase() || base === 'vs rewrite: round 2') return 'vs-rewrite';
    if (base === 'placeholder 012' || base === VS_FLEETWAY_TITLE.toLowerCase() || base === 'vs fleetway') return 'vs-fleetway';
    if (base === 'placeholder 013' || base === WEDNESDAY_TITLE.toLowerCase() || base === 'wednesday infidelity' || base === 'wednesdays infidelity') return 'wednesdays-infidelity';
    if (base === 'placeholder 014' || base === BUCKSHOT_TITLE.toLowerCase()) return 'buckshot-roulette';
    if (base === 'placeholder 015' || base === 'placeholder 15' || base === CLOVER_PIT_TITLE.toLowerCase()) return 'clover-pit';
    if (base === 'placeholder 016' || base === 'placeholder 16' || base === INDIE_CROSS_TITLE.toLowerCase()) return 'indie-cross';
    if (base === 'placeholder 017' || base === 'placeholder 17' || base === MARIO_MADNESS_TITLE.toLowerCase()) return 'mario-madness';
    if (base === 'placeholder 018' || base === 'placeholder 18' || base === VS_KAPI_TITLE.toLowerCase() || base === 'vs. kapi') return 'vs-kapi';
    if (base === 'placeholder 019' || base === 'placeholder 19' || base === SONIC_MANIA_TITLE.toLowerCase()) return 'sonic-mania';
    if (base === 'placeholder 020' || base === 'placeholder 20' || base === ULTRAKILL_TITLE.toLowerCase()) return 'ultrakill';
    if (base === 'placeholder 022' || base === 'placeholder 22' || base === 'sonic.exe unofficial' || base === 'sonic exe unofficial') return 'sonic-unofficial';
    if (base === SEVENTH_TITLE.toLowerCase() || base === 'placeholder 007') return 'suggestions';
    return '';
  }

  function getCardGameKey(card) {
    if (!card) return '';
    var saved = card.getAttribute('data-neo-game-key');
    if (saved) return saved;

    var titleNodes = card.querySelectorAll('p,h1,h2,h3,h4,span,div');
    for (var i = 0; i < titleNodes.length; i++) {
      var key = getGameKeyFromTitle(leaf(titleNodes[i]));
      if (!key) continue;
      card.setAttribute('data-neo-game-key', key);
      return key;
    }
    return '';
  }

  function findSuggestionsCard() {
    // Persist Suggestions identity after its display text or layout changes.
    var marked = document.querySelectorAll('.neo-explore-card[data-neo-game-key="suggestions"], .neo-explore-card[data-neo-suggestions-card="true"]');
    for (var m = 0; m < marked.length; m++) {
      if (isLikelyExploreCard(marked[m])) {
        marked[m].setAttribute('data-neo-game-key', 'suggestions');
        return marked[m];
      }
    }

    var cards = document.querySelectorAll('.neo-explore-card');
    for (var i = 0; i < cards.length; i++) {
      var key = getCardGameKey(cards[i]);
      if (key === 'suggestions' && isLikelyExploreCard(cards[i])) return cards[i];
    }

    // Fallback for layouts where the app has not attached its card-root class.
    var titleNodes = document.querySelectorAll('p,h1,h2,h3,h4,span,div');
    for (var j = 0; j < titleNodes.length; j++) {
      if (getGameKeyFromTitle(leaf(titleNodes[j])) !== 'suggestions') continue;
      var fallbackCard = cardFromTitle(titleNodes[j]);
      if (!fallbackCard || !isLikelyExploreCard(fallbackCard)) continue;
      fallbackCard.setAttribute('data-neo-game-key', 'suggestions');
      return fallbackCard;
    }
    return null;
  }


  function findGridCardItem(card) {
    if (!card) return null;
    var node = card;
    for (var depth = 0; depth < 12 && node && node.parentElement; depth++) {
      var parent = node.parentElement;
      var siblingCards = 0;
      for (var i = 0; i < parent.children.length; i++) {
        var sibling = parent.children[i];
        if (sibling === node) continue;
        if ((sibling.matches && sibling.matches('.aspect-video')) ||
            (sibling.querySelector && sibling.querySelector('.aspect-video'))) {
          siblingCards++;
        }
      }
      // The node at this level is the grid/flex item when its parent also
      // contains another game-card preview.
      if (siblingCards > 0) return node;
      node = parent;
    }
    return card;
  }

  function pinSuggestionsFirst(gameCards) {
    var suggestionsCard = findSuggestionsCard();
    if (!suggestionsCard) {
      window.__neoSuggestionsCard = null;
      return;
    }

    window.__neoSuggestionsCard = suggestionsCard;
    suggestionsCard.setAttribute('data-neo-suggestions-card', 'true');

    var suggestionsItem = findGridCardItem(suggestionsCard);
    var firstGameItem = gameCards && gameCards.length
      ? findGridCardItem(gameCards[0])
      : null;

    if (suggestionsItem) {
      // Preserve the top position even in a CSS grid, and also move the
      // real grid item before the first game item in the DOM.
      suggestionsItem.style.setProperty('order', '-99999', 'important');

      function alreadyBefore(first, second) {
        if (!first || !second || first.parentNode !== second.parentNode) return false;
        for (var sibling = first.nextElementSibling; sibling; sibling = sibling.nextElementSibling) {
          if (sibling === second) return true;
        }
        return false;
      }

      if (firstGameItem && suggestionsItem !== firstGameItem &&
          suggestionsItem.parentNode &&
          suggestionsItem.parentNode === firstGameItem.parentNode) {
        if (!alreadyBefore(suggestionsItem, firstGameItem)) {
          suggestionsItem.parentNode.insertBefore(suggestionsItem, firstGameItem);
        }
      } else if (suggestionsItem.parentElement) {
        // Fallback: locate the first sibling containing any known game card.
        var parent = suggestionsItem.parentElement;
        var firstSiblingGame = null;
        for (var i = 0; i < parent.children.length; i++) {
          var child = parent.children[i];
          if (child === suggestionsItem) continue;
          for (var g = 0; gameCards && g < gameCards.length; g++) {
            if (child === gameCards[g] || (child.contains && child.contains(gameCards[g]))) {
              firstSiblingGame = child;
              break;
            }
          }
          if (firstSiblingGame) break;
        }
        if (firstSiblingGame && !alreadyBefore(suggestionsItem, firstSiblingGame)) {
          parent.insertBefore(suggestionsItem, firstSiblingGame);
        }
      }
    }
  }

  function isTrackedGameTitle(title) {
    return !!getGameKeyFromTitle(title) && getGameKeyFromTitle(title) !== 'suggestions';
  }

  function findCards() {
    var cards = [];
    var suggestionsCard = findSuggestionsCard();

    // Prefer the application's actual card roots. Each matched card receives
    // a stable key once, so later title edits cannot move it into another slot.
    var cardRoots = document.querySelectorAll('.neo-explore-card');
    for (var c = 0; c < cardRoots.length; c++) {
      var root = cardRoots[c];
      if (!isLikelyExploreCard(root) || root === suggestionsCard) continue;
      var key = getCardGameKey(root);
      if (!key || key === 'suggestions') continue;
      if (cards.indexOf(root) === -1) cards.push(root);
    }

    // Fallback for a card whose root class has not been applied yet.
    var titleNodes = document.querySelectorAll('p,h1,h2,h3,h4,span,div');
    for (var i = 0; i < titleNodes.length; i++) {
      var discoveredKey = getGameKeyFromTitle(leaf(titleNodes[i]));
      if (!discoveredKey || discoveredKey === 'suggestions') continue;
      var card = cardFromTitle(titleNodes[i]);
      if (!card || !isLikelyExploreCard(card) || card === suggestionsCard) continue;
      if (!card.getAttribute('data-neo-game-key')) {
        card.setAttribute('data-neo-game-key', discoveredKey);
      }
      if (getCardGameKey(card) === discoveredKey && cards.indexOf(card) === -1) cards.push(card);
    }

    // Sorting is only for visual placement (Suggestions first); it is never
    // used to decide which game a card opens.
    cards.sort(function (a, b) {
      var ar = a.getBoundingClientRect(), br = b.getBoundingClientRect();
      if (Math.abs(ar.top - br.top) > 8) return ar.top - br.top;
      return ar.left - br.left;
    });
    for (var j = 0; j < cards.length; j++) {
      cards[j].setAttribute('data-neo-explore-card', getCardGameKey(cards[j]));
    }
    return cards;
  }

  function getCardTitle(card, gameKey) {
    if (!card) return null;
    var markedTitle = card.querySelector('.neo-explore-card-title');
    if (markedTitle) {
      var markedKey = getGameKeyFromTitle(exactText(markedTitle));
      if (!markedKey || markedKey === gameKey) return markedTitle;
    }

    var nodes = card.querySelectorAll('p,h1,h2,h3,h4,span,div');
    for (var i = 0; i < nodes.length; i++) {
      if (getGameKeyFromTitle(leaf(nodes[i])) === gameKey) return nodes[i];
    }
    return null;
  }


  function repairFavoriteButtons(card) {
    // Favorites are rendered and managed by the React Explore component.
    // Do not replace, hide, or proxy the native button.
    if (!card) return;
    var buttons = card.querySelectorAll('button[aria-label="Add to favorites"], button[aria-label="Remove from favorites"]');
    for (var i = 0; i < buttons.length; i++) {
      var button = buttons[i];
      button.style.removeProperty('display');
      button.style.removeProperty('visibility');
      button.style.removeProperty('opacity');
      button.style.setProperty('position', 'absolute', 'important');
      button.style.setProperty('top', '0.5rem', 'important');
      button.style.setProperty('right', '0.5rem', 'important');
      button.style.setProperty('z-index', '1000', 'important');
      button.style.setProperty('pointer-events', 'auto', 'important');
    }
  }
  function installNewExploreCardTemplateStyle() {
    var style = document.getElementById('neo-explore-card-template-v2');
    if (style) return;
    style = document.createElement('style');
    style.id = 'neo-explore-card-template-v2';
    style.textContent = [
      '.neo-explore-card[data-neo-card-template="v2"]{display:flex!important;flex-direction:column!important;overflow:hidden!important;border-radius:12px!important;border:1px solid rgba(255,255,255,.10)!important;background:#151515!important;box-shadow:0 5px 18px rgba(0,0,0,.22)!important;transition:transform .22s ease,border-color .22s ease,box-shadow .22s ease!important}',
      '.neo-explore-card[data-neo-card-template="v2"]:hover{transform:translateY(-3px)!important;border-color:hsl(var(--accent,0 80% 55%))!important;box-shadow:0 0 0 1px hsl(var(--accent,0 80% 55%)/.35),0 12px 28px hsl(var(--accent,0 80% 55%)/.24)!important}',
      '.neo-explore-card[data-neo-card-template="v2"] .aspect-video{width:100%!important;aspect-ratio:16/9!important;min-height:0!important;overflow:hidden!important;border-radius:0!important}',
      '.neo-explore-card[data-neo-card-template="v2"] .neo-explore-card-content{display:flex!important;flex-direction:column!important;gap:8px!important;padding:14px!important;background:#151515!important}',
      '.neo-explore-card[data-neo-card-template="v2"] .neo-explore-card-title{display:block!important;margin:0!important;padding:0!important;color:#fff!important;font-size:15px!important;font-weight:800!important;line-height:1.2!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}',
      '.neo-explore-card[data-neo-card-template="v2"] .neo-explore-card-description{display:-webkit-box!important;margin:0!important;padding:0!important;color:#aaa!important;font-size:12px!important;font-weight:500!important;line-height:1.45!important;-webkit-line-clamp:2!important;-webkit-box-orient:vertical!important;overflow:hidden!important}',
      '.neo-explore-card[data-neo-card-template="v2"] [data-neo-old-card-metadata="true"]{display:none!important}'
    ].join('');
    (document.head || document.documentElement).appendChild(style);
  }

  function applyNewExploreCardTemplate(card) {
    if (!card || !card.matches || !card.matches('.neo-explore-card')) return;
    var preview = card.querySelector('.aspect-video');
    if (!preview) return;

    installNewExploreCardTemplateStyle();
    card.setAttribute('data-neo-card-template', 'v2');
    card.style.overflow = 'hidden';
    card.style.height = 'auto';
    card.style.minHeight = '0';
    card.style.paddingBottom = '0';
    card.style.display = 'flex';
    card.style.flexDirection = 'column';
    card.style.borderRadius = '12px';
    card.style.background = '#151515';
    card.style.border = '1px solid rgba(255,255,255,.10)';
    card.style.boxShadow = '0 5px 18px rgba(0,0,0,.22)';
    card.style.transition = 'transform .22s ease,border-color .22s ease,box-shadow .22s ease';

    preview.style.position = 'relative';
    preview.style.width = '100%';
    preview.style.height = 'auto';
    preview.style.minHeight = '0';
    preview.style.aspectRatio = '16 / 9';
    preview.style.flex = '0 0 auto';
    preview.style.overflow = 'hidden';

    var content = preview.nextElementSibling;
    if (content && content.querySelector) {
      content.classList.add('neo-explore-card-content');
      var paragraphs = content.querySelectorAll('p');
      if (paragraphs.length > 0) paragraphs[0].classList.add('neo-explore-card-title');
      if (paragraphs.length > 1) paragraphs[1].classList.add('neo-explore-card-description');
    }

    // Remove the previous template's views row and red Featured badge.
    var metadataRows = card.querySelectorAll('.flex.items-center.justify-between');
    for (var mi = 0; mi < metadataRows.length; mi++) {
      var rowText = exactText(metadataRows[mi]);
      if (/\bfeatured\b/i.test(rowText) || /\bviews?\b/i.test(rowText)) {
        metadataRows[mi].setAttribute('data-neo-old-card-metadata', 'true');
        metadataRows[mi].style.display = 'none';
      }
    }

    // Also remove standalone legacy labels without changing card content.
    var oldNodes = card.querySelectorAll('p,span,div');
    for (var oi = 0; oi < oldNodes.length; oi++) {
      var value = leaf(oldNodes[oi]);
      if (value === 'Featured' || /^\d+\s*Views?$/i.test(value) ||
          value === 'lorem ipsum dolor sit amet, consectetur adipiscing elit') {
        oldNodes[oi].style.display = 'none';
      }
    }
    repairFavoriteButtons(card);
  }

  function applyNumberedGameCard(card, title, preview, gameKey, gameTitle, thumbnail, placeholderNumber) {
    title.textContent = gameTitle;
    preview.style.background = '#000';
    preview.style.backgroundColor = '#000';
    preview.style.backgroundImage = 'none';
    preview.style.boxShadow = 'none';

    var imageClass = 'neo-' + gameKey + '-card-image';
    var thumbnailImage = preview.querySelector('.' + imageClass);
    if (!thumbnailImage) {
      thumbnailImage = document.createElement('img');
      thumbnailImage.className = imageClass;
      preview.appendChild(thumbnailImage);
    }
    if (thumbnailImage.getAttribute('src') !== thumbnail) thumbnailImage.src = thumbnail;
    thumbnailImage.alt = gameTitle;
    thumbnailImage.loading = 'lazy';
    thumbnailImage.decoding = 'async';
    thumbnailImage.draggable = false;
    thumbnailImage.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center center;display:block;z-index:1;background:#000;';

    var previewChildren = Array.prototype.slice.call(preview.children);
    for (var i = 0; i < previewChildren.length; i++) {
      if (previewChildren[i] === thumbnailImage || previewChildren[i].tagName === 'BUTTON') continue;
      previewChildren[i].style.display = 'none';
      previewChildren[i].style.visibility = 'hidden';
    }

    var placeholderPattern = new RegExp('^Placeholder\\s*0*' + placeholderNumber + '(?:\\s*[—–-]\\s*featured\\s+game)?$', 'i');
    var textNodes = card.querySelectorAll('p,h1,h2,h3,h4,span,div');
    for (var nodeIndex = 0; nodeIndex < textNodes.length; nodeIndex++) {
      if (placeholderPattern.test(exactText(textNodes[nodeIndex]))) textNodes[nodeIndex].textContent = gameTitle;
    }
  }

  function simplifyCard(card, gameKey) {
    var title = getCardTitle(card, gameKey), preview = card.querySelector('.aspect-video');
    if (!title || !preview) return;
    card.style.overflow = 'hidden';
    card.style.height = 'auto';
    card.style.minHeight = '0';
    card.style.paddingBottom = '0';
    card.style.display = 'flex';
    card.style.flexDirection = 'column';
    preview.style.position = 'relative';
    preview.style.width = '100%';
    preview.style.height = 'auto';
    preview.style.minHeight = '0';
    preview.style.aspectRatio = '16 / 9';
    preview.style.flex = '0 0 auto';
    if (gameKey === 'impostor') {
      title.textContent = FIRST_TITLE;
      var image = preview.querySelector('.neo-simple-game-image');
      if (!image) { image = document.createElement('img'); image.className = 'neo-simple-game-image'; preview.appendChild(image); }
      image.src = FIRST_IMAGE;
      image.alt = FIRST_TITLE;
      image.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;z-index:1;';
      var svgs = preview.querySelectorAll('svg');
      for (var s = 0; s < svgs.length; s++) svgs[s].style.display = 'none';
    }
    if (gameKey === 'sonic') {
      card.setAttribute('data-neo-sonic-exe-card', 'true');
      title.textContent = SECOND_TITLE;
      var image2 = preview.querySelector('.neo-sonic-exe-card-image');
      if (!image2) { image2 = document.createElement('img'); image2.className = 'neo-sonic-exe-card-image'; preview.appendChild(image2); }
      image2.src = SECOND_IMAGE;
      image2.alt = SECOND_TITLE;
      image2.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center center;display:block;z-index:1;background:#000;image-rendering:auto;backface-visibility:hidden;transform:translateZ(0);';
      var svgs2 = preview.querySelectorAll('svg');
      for (var s2 = 0; s2 < svgs2.length; s2++) svgs2[s2].style.display = 'none';
    }
    if (gameKey === 'sonic-unofficial') {
      card.setAttribute('data-neo-sonic-unofficial-card', 'true');
      title.textContent = SONIC_UNOFFICIAL_TITLE;
      preview.style.background = '#000';
      preview.style.backgroundColor = '#000';
      preview.style.backgroundImage = 'none';
      var unofficialThumbnail = preview.querySelector('.neo-sonic-unofficial-card-image');
      if (!unofficialThumbnail) {
        unofficialThumbnail = document.createElement('img');
        unofficialThumbnail.className = 'neo-sonic-unofficial-card-image';
        preview.appendChild(unofficialThumbnail);
      }
      unofficialThumbnail.src = '/assets/seuthumbnail.png';
      unofficialThumbnail.alt = SONIC_UNOFFICIAL_TITLE;
      unofficialThumbnail.loading = 'lazy';
      unofficialThumbnail.decoding = 'async';
      unofficialThumbnail.draggable = false;
      unofficialThumbnail.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center center;display:block;z-index:1;background:#000;';
      var unofficialChildren = Array.prototype.slice.call(preview.children);
      for (var su = 0; su < unofficialChildren.length; su++) {
        var unofficialChild = unofficialChildren[su];
        if (unofficialChild === unofficialThumbnail || unofficialChild.tagName === 'BUTTON') continue;
        unofficialChild.style.display = 'none';
        unofficialChild.style.visibility = 'hidden';
      }
    }
    if (gameKey === 'bloodbath') {
      // Convert the repository's existing Placeholder 008 card in place.
      title.textContent = 'Fnf Bloodbath';
      preview.style.background = '#000';
      preview.style.backgroundColor = '#000';
      preview.style.backgroundImage = 'none';
      preview.style.boxShadow = 'none';

      var bloodbathThumbnail = preview.querySelector('.neo-bloodbath-card-image');
      if (!bloodbathThumbnail) {
        bloodbathThumbnail = document.createElement('img');
        bloodbathThumbnail.className = 'neo-bloodbath-card-image';
        preview.appendChild(bloodbathThumbnail);
      }
      if (bloodbathThumbnail.getAttribute('src') !== '/assets/bloodbath%20improved%20thumbnail.png?v=3') {
        bloodbathThumbnail.src = '/assets/bloodbath%20improved%20thumbnail.png?v=3';
      }
      bloodbathThumbnail.alt = 'Fnf Bloodbath';
      bloodbathThumbnail.loading = 'lazy';
      bloodbathThumbnail.decoding = 'async';
      bloodbathThumbnail.draggable = false;
      bloodbathThumbnail.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center center;display:block;z-index:1;background:#000;';

      var bloodbathChildren = Array.prototype.slice.call(preview.children);
      for (var bb = 0; bb < bloodbathChildren.length; bb++) {
        var bloodbathChild = bloodbathChildren[bb];
        if (bloodbathChild === bloodbathThumbnail || bloodbathChild.tagName === 'BUTTON') continue;
        bloodbathChild.style.display = 'none';
        bloodbathChild.style.visibility = 'hidden';
      }

      var bloodbathTextNodes = card.querySelectorAll('p,h1,h2,h3,h4,span,div');
      for (var bbt = 0; bbt < bloodbathTextNodes.length; bbt++) {
        var bloodbathText = exactText(bloodbathTextNodes[bbt]);
        if (/^Placeholder\s*008\s*[—–-]\s*featured\s+game$/i.test(bloodbathText)) {
          bloodbathTextNodes[bbt].textContent = 'Fnf Bloodbath';
        }
      }
    }
    if (gameKey === 'cuphead') {
      // Convert Placeholder 009 to the Cuphead card without changing the
      // underlying Explore data or the other numbered slots.
      title.textContent = CUPHEAD_TITLE;
      preview.style.background = '#000';
      preview.style.backgroundColor = '#000';
      preview.style.backgroundImage = 'none';
      preview.style.boxShadow = 'none';

      var cupheadThumbnail = preview.querySelector('.neo-cuphead-card-image');
      if (!cupheadThumbnail) {
        cupheadThumbnail = document.createElement('img');
        cupheadThumbnail.className = 'neo-cuphead-card-image';
        preview.appendChild(cupheadThumbnail);
      }
      if (cupheadThumbnail.getAttribute('src') !== CUPHEAD_THUMBNAIL) {
        cupheadThumbnail.src = CUPHEAD_THUMBNAIL;
      }
      cupheadThumbnail.alt = CUPHEAD_TITLE;
      cupheadThumbnail.loading = 'lazy';
      cupheadThumbnail.decoding = 'async';
      cupheadThumbnail.draggable = false;
      cupheadThumbnail.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center center;display:block;z-index:1;background:#000;';

      var cupheadChildren = Array.prototype.slice.call(preview.children);
      for (var ch = 0; ch < cupheadChildren.length; ch++) {
        var cupheadChild = cupheadChildren[ch];
        if (cupheadChild === cupheadThumbnail || cupheadChild.tagName === 'BUTTON') continue;
        cupheadChild.style.display = 'none';
        cupheadChild.style.visibility = 'hidden';
      }

      var cupheadTextNodes = card.querySelectorAll('p,h1,h2,h3,h4,span,div');
      for (var ct = 0; ct < cupheadTextNodes.length; ct++) {
        var cupheadText = exactText(cupheadTextNodes[ct]);
        if (/^Placeholder\s*009(?:\s*[—–-]\s*featured\s+game)?$/i.test(cupheadText)) {
          cupheadTextNodes[ct].textContent = CUPHEAD_TITLE;
        }
      }
    }
    if (gameKey === 'minecraft-eaglercraft') {
      title.textContent = EAGLERCRAFT_TITLE;
      preview.style.background = '#000';
      preview.style.backgroundColor = '#000';
      preview.style.backgroundImage = 'none';
      preview.style.boxShadow = 'none';

      var minecraftThumbnail = preview.querySelector('.neo-minecraft-pe-card-image');
      if (!minecraftThumbnail) {
        minecraftThumbnail = document.createElement('img');
        minecraftThumbnail.className = 'neo-minecraft-pe-card-image';
        preview.appendChild(minecraftThumbnail);
      }
      if (minecraftThumbnail.getAttribute('src') !== EAGLERCRAFT_THUMBNAIL) {
        minecraftThumbnail.src = EAGLERCRAFT_THUMBNAIL;
      }
      minecraftThumbnail.alt = EAGLERCRAFT_TITLE;
      minecraftThumbnail.loading = 'lazy';
      minecraftThumbnail.decoding = 'async';
      minecraftThumbnail.draggable = false;
      minecraftThumbnail.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center center;display:block;z-index:1;background:#000;';

      var minecraftChildren = Array.prototype.slice.call(preview.children);
      for (var mc = 0; mc < minecraftChildren.length; mc++) {
        var minecraftChild = minecraftChildren[mc];
        if (minecraftChild === minecraftThumbnail || minecraftChild.tagName === 'BUTTON') continue;
        minecraftChild.style.display = 'none';
        minecraftChild.style.visibility = 'hidden';
      }

      var minecraftTextNodes = card.querySelectorAll('p,h1,h2,h3,h4,span,div');
      for (var mct = 0; mct < minecraftTextNodes.length; mct++) {
        var minecraftText = exactText(minecraftTextNodes[mct]);
        if (/^Placeholder\s*010(?:\s*[—–-]\s*featured\s+game)?$/i.test(minecraftText)) {
          minecraftTextNodes[mct].textContent = 'Minecraft';
        }
      }
    }
    if (gameKey === 'minecraft-pe') {
      title.textContent = MINECRAFT_PE_TITLE;
      preview.style.background = '#000';
      preview.style.backgroundColor = '#000';
      preview.style.backgroundImage = 'none';
      preview.style.boxShadow = 'none';

      var mcpeThumbnail = preview.querySelector('.neo-minecraft-pocket-edition-card-image');
      if (!mcpeThumbnail) {
        mcpeThumbnail = document.createElement('img');
        mcpeThumbnail.className = 'neo-minecraft-pocket-edition-card-image';
        preview.appendChild(mcpeThumbnail);
      }
      if (mcpeThumbnail.getAttribute('src') !== MINECRAFT_PE_THUMBNAIL) {
        mcpeThumbnail.src = MINECRAFT_PE_THUMBNAIL;
      }
      mcpeThumbnail.alt = MINECRAFT_PE_TITLE;
      mcpeThumbnail.loading = 'lazy';
      mcpeThumbnail.decoding = 'async';
      mcpeThumbnail.draggable = false;
      mcpeThumbnail.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center center;display:block;z-index:1;background:#000;';

      var mcpeChildren = Array.prototype.slice.call(preview.children);
      for (var mcpe = 0; mcpe < mcpeChildren.length; mcpe++) {
        var mcpeChild = mcpeChildren[mcpe];
        if (mcpeChild === mcpeThumbnail || mcpeChild.tagName === 'BUTTON') continue;
        mcpeChild.style.display = 'none';
        mcpeChild.style.visibility = 'hidden';
      }

      var mcpeTextNodes = card.querySelectorAll('p,h1,h2,h3,h4,span,div');
      for (var mcpet = 0; mcpet < mcpeTextNodes.length; mcpet++) {
        var mcpeText = exactText(mcpeTextNodes[mcpet]);
        if (/^Placeholder\s*021(?:\s*[—–-]\s*featured\s+game)?$/i.test(mcpeText)) {
          mcpeTextNodes[mcpet].textContent = MINECRAFT_PE_TITLE;
        }
      }
    }
    if (gameKey === 'vs-rewrite') {
      title.textContent = VS_REWRITE_TITLE;
      preview.style.background = '#000';
      preview.style.backgroundColor = '#000';
      preview.style.backgroundImage = 'none';
      preview.style.boxShadow = 'none';

      var rewriteThumbnail = preview.querySelector('.neo-vs-rewrite-card-image');
      if (!rewriteThumbnail) {
        rewriteThumbnail = document.createElement('img');
        rewriteThumbnail.className = 'neo-vs-rewrite-card-image';
        preview.appendChild(rewriteThumbnail);
      }
      if (rewriteThumbnail.getAttribute('src') !== VS_REWRITE_THUMBNAIL) {
        rewriteThumbnail.src = VS_REWRITE_THUMBNAIL;
      }
      rewriteThumbnail.alt = VS_REWRITE_TITLE;
      rewriteThumbnail.loading = 'lazy';
      rewriteThumbnail.decoding = 'async';
      rewriteThumbnail.draggable = false;
      rewriteThumbnail.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center center;display:block;z-index:1;background:#000;';

      var rewriteChildren = Array.prototype.slice.call(preview.children);
      for (var rw = 0; rw < rewriteChildren.length; rw++) {
        var rewriteChild = rewriteChildren[rw];
        if (rewriteChild === rewriteThumbnail || rewriteChild.tagName === 'BUTTON') continue;
        rewriteChild.style.display = 'none';
        rewriteChild.style.visibility = 'hidden';
      }

      var rewriteTextNodes = card.querySelectorAll('p,h1,h2,h3,h4,span,div');
      for (var rwt = 0; rwt < rewriteTextNodes.length; rwt++) {
        var rewriteText = exactText(rewriteTextNodes[rwt]);
        if (/^Placeholder\s*011(?:\s*[—–-]\s*featured\s+game)?$/i.test(rewriteText)) {
          rewriteTextNodes[rwt].textContent = VS_REWRITE_TITLE;
        }
      }
    }
    if (gameKey === 'vs-fleetway') {
      title.textContent = VS_FLEETWAY_TITLE;
      preview.style.background = '#000';
      preview.style.backgroundColor = '#000';
      preview.style.backgroundImage = 'none';
      preview.style.boxShadow = 'none';

      var fleetwayThumbnail = preview.querySelector('.neo-vs-fleetway-card-image');
      if (!fleetwayThumbnail) {
        fleetwayThumbnail = document.createElement('img');
        fleetwayThumbnail.className = 'neo-vs-fleetway-card-image';
        preview.appendChild(fleetwayThumbnail);
      }
      if (fleetwayThumbnail.getAttribute('src') !== VS_FLEETWAY_THUMBNAIL) {
        fleetwayThumbnail.src = VS_FLEETWAY_THUMBNAIL;
      }
      fleetwayThumbnail.alt = VS_FLEETWAY_TITLE;
      fleetwayThumbnail.loading = 'lazy';
      fleetwayThumbnail.decoding = 'async';
      fleetwayThumbnail.draggable = false;
      fleetwayThumbnail.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center center;display:block;z-index:1;background:#000;';

      var fleetwayChildren = Array.prototype.slice.call(preview.children);
      for (var fw = 0; fw < fleetwayChildren.length; fw++) {
        var fleetwayChild = fleetwayChildren[fw];
        if (fleetwayChild === fleetwayThumbnail || fleetwayChild.tagName === 'BUTTON') continue;
        fleetwayChild.style.display = 'none';
        fleetwayChild.style.visibility = 'hidden';
      }

      var fleetwayTextNodes = card.querySelectorAll('p,h1,h2,h3,h4,span,div');
      for (var fwt = 0; fwt < fleetwayTextNodes.length; fwt++) {
        var fleetwayText = exactText(fleetwayTextNodes[fwt]);
        if (/^Placeholder\s*012(?:\s*[—–-]\s*featured\s+game)?$/i.test(fleetwayText)) {
          fleetwayTextNodes[fwt].textContent = VS_FLEETWAY_TITLE;
        }
      }
    }
    if (gameKey === 'wednesdays-infidelity') {
      title.textContent = WEDNESDAY_TITLE;
      preview.style.background = '#000';
      preview.style.backgroundColor = '#000';
      preview.style.backgroundImage = 'none';
      preview.style.boxShadow = 'none';

      var wednesdayThumbnail = preview.querySelector('.neo-wednesdays-infidelity-card-image');
      if (!wednesdayThumbnail) {
        wednesdayThumbnail = document.createElement('img');
        wednesdayThumbnail.className = 'neo-wednesdays-infidelity-card-image';
        preview.appendChild(wednesdayThumbnail);
      }
      if (wednesdayThumbnail.getAttribute('src') !== WEDNESDAY_THUMBNAIL) {
        wednesdayThumbnail.src = WEDNESDAY_THUMBNAIL;
      }
      wednesdayThumbnail.alt = WEDNESDAY_TITLE;
      wednesdayThumbnail.loading = 'lazy';
      wednesdayThumbnail.decoding = 'async';
      wednesdayThumbnail.draggable = false;
      wednesdayThumbnail.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center center;display:block;z-index:1;background:#000;';

      var wednesdayChildren = Array.prototype.slice.call(preview.children);
      for (var wed = 0; wed < wednesdayChildren.length; wed++) {
        var wednesdayChild = wednesdayChildren[wed];
        if (wednesdayChild === wednesdayThumbnail || wednesdayChild.tagName === 'BUTTON') continue;
        wednesdayChild.style.display = 'none';
        wednesdayChild.style.visibility = 'hidden';
      }

      var wednesdayTextNodes = card.querySelectorAll('p,h1,h2,h3,h4,span,div');
      for (var wedt = 0; wedt < wednesdayTextNodes.length; wedt++) {
        var wednesdayText = exactText(wednesdayTextNodes[wedt]);
        if (/^Placeholder\s*013(?:\s*[—–-]\s*featured\s+game)?$/i.test(wednesdayText)) {
          wednesdayTextNodes[wedt].textContent = WEDNESDAY_TITLE;
        }
      }
    }

    if (gameKey === 'buckshot-roulette') {
      title.textContent = BUCKSHOT_TITLE;
      preview.style.background = '#000';
      preview.style.backgroundColor = '#000';
      preview.style.backgroundImage = 'none';
      preview.style.boxShadow = 'none';
      var buckshotThumbnail = preview.querySelector('.neo-buckshot-roulette-card-image');
      if (!buckshotThumbnail) {
        buckshotThumbnail = document.createElement('img');
        buckshotThumbnail.className = 'neo-buckshot-roulette-card-image';
        preview.appendChild(buckshotThumbnail);
      }
      if (buckshotThumbnail.getAttribute('src') !== BUCKSHOT_THUMBNAIL) buckshotThumbnail.src = BUCKSHOT_THUMBNAIL;
      buckshotThumbnail.alt = BUCKSHOT_TITLE;
      buckshotThumbnail.loading = 'lazy';
      buckshotThumbnail.decoding = 'async';
      buckshotThumbnail.draggable = false;
      buckshotThumbnail.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center center;display:block;z-index:1;background:#000;';
      var buckshotChildren = Array.prototype.slice.call(preview.children);
      for (var bs = 0; bs < buckshotChildren.length; bs++) {
        if (buckshotChildren[bs] === buckshotThumbnail || buckshotChildren[bs].tagName === 'BUTTON') continue;
        buckshotChildren[bs].style.display = 'none';
        buckshotChildren[bs].style.visibility = 'hidden';
      }
      var buckshotTextNodes = card.querySelectorAll('p,h1,h2,h3,h4,span,div');
      for (var bst = 0; bst < buckshotTextNodes.length; bst++) {
        if (/^Placeholder\s*014(?:\s*[—–-]\s*featured\s+game)?$/i.test(exactText(buckshotTextNodes[bst]))) buckshotTextNodes[bst].textContent = BUCKSHOT_TITLE;
      }
    }
    if (gameKey === 'clover-pit') {
      title.textContent = CLOVER_PIT_TITLE;
      preview.style.background = '#000';
      preview.style.backgroundColor = '#000';
      preview.style.backgroundImage = 'none';
      preview.style.boxShadow = 'none';
      var cloverPitThumbnail = preview.querySelector('.neo-clover-pit-card-image');
      if (!cloverPitThumbnail) {
        cloverPitThumbnail = document.createElement('img');
        cloverPitThumbnail.className = 'neo-clover-pit-card-image';
        preview.appendChild(cloverPitThumbnail);
      }
      if (cloverPitThumbnail.getAttribute('src') !== CLOVER_PIT_THUMBNAIL) cloverPitThumbnail.src = CLOVER_PIT_THUMBNAIL;
      cloverPitThumbnail.alt = CLOVER_PIT_TITLE;
      cloverPitThumbnail.loading = 'lazy';
      cloverPitThumbnail.decoding = 'async';
      cloverPitThumbnail.draggable = false;
      cloverPitThumbnail.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center center;display:block;z-index:1;background:#000;';
      var cloverPitChildren = Array.prototype.slice.call(preview.children);
      for (var cp = 0; cp < cloverPitChildren.length; cp++) {
        if (cloverPitChildren[cp] === cloverPitThumbnail || cloverPitChildren[cp].tagName === 'BUTTON') continue;
        cloverPitChildren[cp].style.display = 'none';
        cloverPitChildren[cp].style.visibility = 'hidden';
      }
      var cloverPitTextNodes = card.querySelectorAll('p,h1,h2,h3,h4,span,div');
      for (var cpt = 0; cpt < cloverPitTextNodes.length; cpt++) {
        if (/^Placeholder\s*015(?:\s*[—–-]\s*featured\s+game)?$/i.test(exactText(cloverPitTextNodes[cpt]))) cloverPitTextNodes[cpt].textContent = CLOVER_PIT_TITLE;
      }
    }
    if (gameKey === 'indie-cross') {
      applyNumberedGameCard(card, title, preview, gameKey, INDIE_CROSS_TITLE, INDIE_CROSS_THUMBNAIL, 16);
    }
    if (gameKey === 'mario-madness') {
      applyNumberedGameCard(card, title, preview, gameKey, MARIO_MADNESS_TITLE, MARIO_MADNESS_THUMBNAIL, 17);
    }
    if (gameKey === 'vs-kapi') {
      applyNumberedGameCard(card, title, preview, gameKey, VS_KAPI_TITLE, VS_KAPI_THUMBNAIL, 18);
    }
    if (gameKey === 'sonic-mania') {
      applyNumberedGameCard(card, title, preview, gameKey, SONIC_MANIA_TITLE, SONIC_MANIA_THUMBNAIL, 19);
    }
    if (gameKey === 'ultrakill') {
      applyNumberedGameCard(card, title, preview, gameKey, ULTRAKILL_TITLE, ULTRAKILL_THUMBNAIL, 20);
    }
    if (gameKey === 'suggestions') {
      // Suggestions uses the supplied repository artwork for its card thumbnail.
      title.textContent = SEVENTH_TITLE;
      preview.style.background = '#000';
      preview.style.backgroundColor = '#000';
      preview.style.backgroundImage = 'none';
      var suggestionsImage = preview.querySelector('.neo-suggestions-card-image');
      if (!suggestionsImage) {
        suggestionsImage = document.createElement('img');
        suggestionsImage.className = 'neo-suggestions-card-image';
        preview.appendChild(suggestionsImage);
      }
      suggestionsImage.src = SUGGESTIONS_IMAGE;
      suggestionsImage.alt = SUGGESTIONS_TITLE;
      suggestionsImage.draggable = false;
      suggestionsImage.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center center;display:block;z-index:1;background:#000;';
      card.setAttribute('data-neo-card-type', 'suggestions');

      // Replace the old placeholder subtitle with dedicated Suggestions copy.
      // This text is part of the original card data, so changing only the title
      // and thumbnail leaves the outdated Placeholder 007 label visible.
      var suggestionTextNodes = card.querySelectorAll('p,h1,h2,h3,h4,span,div');
      for (var sdi = 0; sdi < suggestionTextNodes.length; sdi++) {
        var suggestionNode = suggestionTextNodes[sdi];
        if (suggestionNode === title) continue;
        var suggestionText = exactText(suggestionNode);
        if (/^Placeholder\s*007\s*[—–-]\s*featured\s+game$/i.test(suggestionText)) {
          suggestionNode.textContent = 'Suggest a game or share feedback with Neo.';
          suggestionNode.classList.add('neo-suggestions-description');
          suggestionNode.style.display = 'block';
          suggestionNode.style.margin = '0';
          suggestionNode.style.padding = '0 14px 10px';
          suggestionNode.style.fontSize = '12px';
          suggestionNode.style.lineHeight = '1.4';
          suggestionNode.style.fontWeight = '600';
          suggestionNode.style.color = 'rgba(210,210,210,.82)';
        }
      }

      var suggestionsChildren = Array.prototype.slice.call(preview.children);
      for (var sci = 0; sci < suggestionsChildren.length; sci++) {
        if (suggestionsChildren[sci] === suggestionsImage) continue;
        suggestionsChildren[sci].style.display = 'none';
        suggestionsChildren[sci].style.visibility = 'hidden';
      }
    }
    if (gameKey === 'tricky-clowned-out') {
      // Card 006 uses the current Explore card treatment.
      title.textContent = SIXTH_TITLE;
      preview.style.background = '#000';
      preview.style.backgroundColor = '#000';
      preview.style.backgroundImage = 'none';
      preview.style.boxShadow = 'none';

      var clownedThumbnail = preview.querySelector('.neo-tricky-clowned-card-image');
      if (!clownedThumbnail) {
        clownedThumbnail = document.createElement('img');
        clownedThumbnail.className = 'neo-tricky-clowned-card-image';
        preview.appendChild(clownedThumbnail);
      }
      if (clownedThumbnail.getAttribute('src') !== '/assets/vsclownedout-hq.svg?v=1') {
        clownedThumbnail.src = '/assets/vsclownedout.png?v=1';
      }
      clownedThumbnail.alt = SIXTH_TITLE;
      clownedThumbnail.draggable = false;
      clownedThumbnail.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center center;display:block;z-index:1;background:#000;image-rendering:auto;-ms-interpolation-mode:bicubic;backface-visibility:hidden;transform:translateZ(0);';

      var clownedChildren = Array.prototype.slice.call(preview.children);
      for (var cc = 0; cc < clownedChildren.length; cc++) {
        var clownedChild = clownedChildren[cc];
        if (clownedChild === clownedThumbnail) continue;
        clownedChild.style.display = 'none';
        clownedChild.style.visibility = 'hidden';
      }
    }
    if (gameKey === 'tricky') {
      // Card 005 uses the supplied Vs Tricky artwork as its thumbnail.
      title.textContent = FIFTH_TITLE;
      preview.style.background = '#000';
      preview.style.backgroundColor = '#000';
      preview.style.backgroundImage = 'none';
      preview.style.boxShadow = 'none';

      var trickyThumbnail = preview.querySelector('.neo-tricky-card-image');
      if (!trickyThumbnail) {
        trickyThumbnail = document.createElement('img');
        trickyThumbnail.className = 'neo-tricky-card-image';
        preview.appendChild(trickyThumbnail);
      }
      if (trickyThumbnail.getAttribute('src') !== '/assets/Vstricky.png?v=1') {
        trickyThumbnail.src = '/assets/Vstricky.png?v=1';
      }
      trickyThumbnail.alt = FIFTH_TITLE;
      trickyThumbnail.draggable = false;
      trickyThumbnail.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;z-index:1;background:#000;image-rendering:auto;';

      var trickyChildren = Array.prototype.slice.call(preview.children);
      for (var tc = 0; tc < trickyChildren.length; tc++) {
        var trickyChild = trickyChildren[tc];
        if (trickyChild === trickyThumbnail) continue;
        trickyChild.style.display = 'none';
        trickyChild.style.visibility = 'hidden';
      }
    }
    if (gameKey === 'vs-impostor') {
      // Card 004 uses the supplied Vs Impostor artwork as its thumbnail.
      title.textContent = FOURTH_TITLE;
      preview.style.background = '#000';
      preview.style.backgroundColor = '#000';
      preview.style.backgroundImage = 'none';
      preview.style.boxShadow = 'none';

      var impostorThumbnail = preview.querySelector('.neo-vs-impostor-card-image');
      if (!impostorThumbnail) {
        impostorThumbnail = document.createElement('img');
        impostorThumbnail.className = 'neo-vs-impostor-card-image';
        preview.appendChild(impostorThumbnail);
      }
      if (impostorThumbnail.getAttribute('src') !== '/assets/impostorv4.png?v=1') impostorThumbnail.src = '/assets/impostorv4.png?v=1';
      impostorThumbnail.alt = FOURTH_TITLE;
      impostorThumbnail.draggable = false;
      impostorThumbnail.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;z-index:1;background:transparent;image-rendering:auto;';
      
      var inheritedChildren = Array.prototype.slice.call(preview.children);
      for (var ic = 0; ic < inheritedChildren.length; ic++) {
        var child = inheritedChildren[ic];
        if (child === impostorThumbnail) continue;
        child.style.display = 'none';
        child.style.visibility = 'hidden';
      }
    }
    if (gameKey === 'hank') {
      title.textContent = THIRD_TITLE;
      var hankImage = preview.querySelector('.neo-hank-card-image');
      if (!hankImage) {
        hankImage = document.createElement('img');
        hankImage.className = 'neo-hank-card-image';
        preview.appendChild(hankImage);
      }
      hankImage.src = HANK_THUMBNAIL_URL;
      hankImage.alt = THIRD_TITLE;
      hankImage.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;z-index:1;';
      preview.style.background = '#000';
      preview.style.backgroundColor = '#000';
      var genericImages = preview.querySelectorAll('img');
      for (var gi = 0; gi < genericImages.length; gi++) {
        if (genericImages[gi] !== hankImage) genericImages[gi].style.display = 'none';
      }
      var genericSvgs = preview.querySelectorAll('svg');
      for (var gs = 0; gs < genericSvgs.length; gs++) genericSvgs[gs].style.display = 'none';
    }
    title.style.display = 'block';
    title.style.width = '100%';
    title.style.boxSizing = 'border-box';
    title.style.margin = '0';
    title.style.padding = '14px';
    title.style.fontWeight = '800';
    title.style.fontSize = '15px';
    title.style.lineHeight = '1.2';
    title.style.position = 'relative';
    title.style.zIndex = '2';
    var descendants = card.querySelectorAll('*');
    for (var d = 0; d < descendants.length; d++) {
      var el = descendants[d];
      if (el.tagName === 'BUTTON') continue;
      if (el === title || (el.contains && el.contains(title))) continue;
      var value = leaf(el);
      if (value === 'lorem ipsum dolor sit amet, consectetur adipiscing elit' || value === 'Featured' || /^(\d+)\s*Views?$/i.test(value)) el.style.display = 'none';
    }
    var buttons = card.querySelectorAll('button');
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].style.display = '';
      buttons[b].style.visibility = 'visible';
      buttons[b].style.opacity = '1';
      buttons[b].style.pointerEvents = 'auto';
      buttons[b].style.zIndex = '20';
    }
    repairFavoriteButtons(card);
  }
  function bindGameCardClick(card, gameKey) {
    if (!card || !gameKey) return;
    if (card.__neoBoundGameKey === gameKey && card.__neoGameClickHandler) return;

    if (card.__neoGameClickHandler) {
      try { card.removeEventListener('click', card.__neoGameClickHandler, true); } catch (_) {}
    }

    var handler = function (event) {
      if (event.target && event.target.closest &&
          event.target.closest('button[aria-label*="favorite" i]')) return;

      // Keep the original click flowing to the app's React card handler.
      // React opens the shared viewer; this handler only records which game
      // was selected so the viewer can load the correct game content.
      setSelectedGame(gameKey);
      scheduleViewerActivation();
    };

    card.__neoBoundGameKey = gameKey;
    card.__neoGameClickHandler = handler;
    card.addEventListener('click', handler, true);
  }

  function setSelectedGame(value) {
    var previousValue = window.__neoSelectedGame || '';
    try {
      if (value) sessionStorage.setItem(SELECTED_GAME_KEY, value);
      else sessionStorage.removeItem(SELECTED_GAME_KEY);
    } catch (_) {}
    window.__neoSelectedGame = value || '';
    window.__neoSonicViewer = value === 'sonic' || value === 'sonic-unofficial';
    if (value === 'bloodbath' && value !== previousValue) window.__neoBloodbathEngStarted = false;
    if (!value) window.__neoBloodbathEngStarted = false;

    // The Vs Impostor selection screen is reset whenever a new viewer
    // session is opened. Clicking either selection button then dismisses
    // both buttons until this viewer is closed.
    if ((value === 'vs-impostor' || value === 'tricky' || value === 'tricky-clowned-out') && value !== previousValue) {
      window.__neoImpostorSelectionDismissed = false;
    } else if (!value) {
      window.__neoImpostorSelectionDismissed = false;
    }

    if (!value && window.__neoViewerHeaderObserver) {
      try { window.__neoViewerHeaderObserver.disconnect(); } catch (_) {}
      window.__neoViewerHeaderObserver = null;
      window.__neoObservedViewerHeader = null;
    }
  }
  function getSelectedGame() {
    if (window.__neoSelectedGame === 'sonic' || window.__neoSelectedGame === 'sonic-unofficial' || window.__neoSelectedGame === 'impostor' || window.__neoSelectedGame === 'hank' || window.__neoSelectedGame === 'vs-impostor' || window.__neoSelectedGame === 'tricky' || window.__neoSelectedGame === 'tricky-clowned-out' || window.__neoSelectedGame === 'suggestions' || window.__neoSelectedGame === 'bloodbath' || window.__neoSelectedGame === 'cuphead' || window.__neoSelectedGame === 'minecraft-eaglercraft' || window.__neoSelectedGame === 'minecraft-pe' || window.__neoSelectedGame === 'vs-rewrite' || window.__neoSelectedGame === 'vs-fleetway' || window.__neoSelectedGame === 'wednesdays-infidelity' || window.__neoSelectedGame === 'buckshot-roulette' || window.__neoSelectedGame === 'clover-pit' || window.__neoSelectedGame === 'indie-cross' || window.__neoSelectedGame === 'mario-madness' || window.__neoSelectedGame === 'vs-kapi' || window.__neoSelectedGame === 'sonic-mania' || window.__neoSelectedGame === 'ultrakill') return window.__neoSelectedGame;
    try {
      var value = sessionStorage.getItem(SELECTED_GAME_KEY);
      if (value === 'sonic' || value === 'sonic-unofficial' || value === 'impostor' || value === 'hank' || value === 'vs-impostor' || value === 'tricky' || value === 'tricky-clowned-out' || value === 'suggestions' || value === 'bloodbath' || value === 'cuphead' || value === 'minecraft-eaglercraft' || value === 'minecraft-pe' || value === 'vs-rewrite' || value === 'vs-fleetway' || value === 'wednesdays-infidelity' || value === 'buckshot-roulette' || value === 'clover-pit' || value === 'indie-cross' || value === 'mario-madness' || value === 'vs-kapi' || value === 'sonic-mania' || value === 'ultrakill') {
        window.__neoSelectedGame = value;
        window.__neoSonicViewer = value === 'sonic' || value === 'sonic-unofficial';
        return value;
      }
    } catch (_) {}
    return '';
  }
  function simplifyExplore() {
    if (!isExplorePage()) {
      window.__neoLastExplorePath = location.pathname;
      return;
    }
    if (window.__neoLastExplorePath !== location.pathname || !window.__neoExploreStateInitialized) {
      window.__neoLastExplorePath = location.pathname;
      window.__neoExploreStateInitialized = true;
      setSelectedGame('');
    }
    // Once a game viewer is active, leave the React card tree alone.
    if (getSelectedGame()) return;

    var everyExploreCard = document.querySelectorAll('.neo-explore-card');
    for (var ec = 0; ec < everyExploreCard.length; ec++) {
      applyNewExploreCardTemplate(everyExploreCard[ec]);
    }

    var suggestionsCard = findSuggestionsCard();
    if (suggestionsCard) {
      suggestionsCard.setAttribute('data-neo-game-key', 'suggestions');
      suggestionsCard.setAttribute('data-neo-suggestions-card', 'true');
      simplifyCard(suggestionsCard, 'suggestions');
      bindGameCardClick(suggestionsCard, 'suggestions');
    }

    var cards = findCards();
    pinSuggestionsFirst(cards);

    // Card behavior comes exclusively from its stored identity key. DOM order,
    // card title changes, and grid reflows no longer affect viewer selection.
    for (var i = 0; i < cards.length; i++) {
      var gameKey = getCardGameKey(cards[i]);
      if (!gameKey || gameKey === 'suggestions') continue;
      simplifyCard(cards[i], gameKey);
      bindGameCardClick(cards[i], gameKey);
    }
  }

  function findViewerRoot() {
    var nodes = document.querySelectorAll('div');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i], cls = el.classList;
      if (!cls || !cls.contains('fixed') || !cls.contains('inset-0') ||
          !cls.contains('flex') || !cls.contains('flex-col')) continue;
      var r = el.getBoundingClientRect();
      if (r.width < window.innerWidth * 0.9 || r.height < window.innerHeight * 0.8) continue;
      if (el.children.length < 2) continue;
      var header = el.children[0], hr = header.getBoundingClientRect();
      if (hr.height < 40 || hr.height > 64 || hr.width < window.innerWidth * 0.9) continue;
      if (!header.querySelectorAll('button').length) continue;
      return el;
    }
    return null;
  }

  function getViewerParts(root) {
    if (!root || root.children.length < 2) return null;
    var header = root.children[0];
    var stage = root.children[1];
    var left = header.children[0] || null;
    var right = header.children[1] || null;
    var title = null;
    if (left) {
      // Preserve the existing header structure. Find the title wherever the
      // current app rendered it (span/div/heading) instead of assuming span.
      var titleNodes = left.querySelectorAll('span,p,h1,h2,h3,h4,div');
      for (var i = 0; i < titleNodes.length; i++) {
        var candidate = titleNodes[i];
        var t = exactText(candidate);
        if (t === 'Placeholder 1' || t === 'Placeholder 2' || t === 'Placeholder 3' || t === 'Placeholder 16' || t === 'Placeholder 17' || t === 'Placeholder 18' || t === 'Placeholder 20' || t === 'Placeholder 020' || t === 'Placeholder 016' || t === 'Placeholder 017' || t === 'Placeholder 018' ||
            t === FOURTH_TITLE || t === 'Neo Game 004' || t === 'Neo Game 4' || /^Placeholder\s*\d{1,3}(?:\s*[—–-]\s*Featured\s+Game)?$/i.test(t) ||
            t === FIRST_TITLE || t === SECOND_TITLE || t === SONIC_UNOFFICIAL_TITLE || t === THIRD_TITLE || t === 'Placeholder 005' || t === FIFTH_TITLE || t === 'Placeholder 006' || t === SIXTH_TITLE || t === 'Fnf Bloodbath' || t === 'FNF:BLOODBATH' || t === SEVENTH_TITLE || t === SUGGESTIONS_TITLE ||
            t === VIEWER_TITLE || t === SONIC_VIEWER_TITLE || t === CUPHEAD_TITLE || t === EAGLERCRAFT_TITLE || t === MINECRAFT_PE_TITLE || t === VS_REWRITE_TITLE || t === VS_FLEETWAY_TITLE || t === WEDNESDAY_TITLE || t === BUCKSHOT_TITLE || t === CLOVER_PIT_TITLE || t === INDIE_CROSS_TITLE || t === MARIO_MADNESS_TITLE || t === VS_KAPI_TITLE || t === SONIC_MANIA_TITLE || t === ULTRAKILL_TITLE) {
          title = candidate;
          break;
        }
      }
    }
    return {header:header, stage:stage, left:left, right:right, title:title};
  }

  function updateViewerLogo(parts, selectedGame) {
    if (!parts || !parts.left || !parts.title) return;

    var left = parts.left;
    var desiredIcon =
      selectedGame === 'sonic-unofficial' ? '/assets/seulogo.png' :
      selectedGame === 'sonic' ? SONIC_ICON_URL :
      selectedGame === 'hank' ? HANK_ICON_URL :
      selectedGame === 'impostor' ? ICON_URL :
      selectedGame === 'vs-impostor' ? IMPOSTOR_ICON_URL :
      selectedGame === 'tricky' ? TRICKY_ICON_URL :
      selectedGame === 'tricky-clowned-out' ? '/assets/TrickyCOLogo.webp?v=1' :
      selectedGame === 'bloodbath' ? '/assets/bloodbathlogofnf.png?v=2' :
      selectedGame === 'suggestions' ? SUGGESTIONS_IMAGE :
      selectedGame === 'cuphead' ? CUPHEAD_ICON :
      selectedGame === 'minecraft-eaglercraft' ? EAGLERCRAFT_ICON :
      selectedGame === 'minecraft-pe' ? MINECRAFT_PE_ICON :
      selectedGame === 'vs-rewrite' ? VS_REWRITE_ICON :
      selectedGame === 'vs-fleetway' ? VS_FLEETWAY_ICON :
      selectedGame === 'wednesdays-infidelity' ? WEDNESDAY_ICON :
      selectedGame === 'buckshot-roulette' ? BUCKSHOT_ICON :
      selectedGame === 'clover-pit' ? CLOVER_PIT_ICON :
      selectedGame === 'indie-cross' ? INDIE_CROSS_ICON :
      selectedGame === 'mario-madness' ? MARIO_MADNESS_ICON :
      selectedGame === 'vs-kapi' ? VS_KAPI_ICON :
      selectedGame === 'sonic-mania' ? SONIC_MANIA_ICON :
      selectedGame === 'ultrakill' ? ULTRAKILL_ICON :
      '';

    left.style.display = 'flex';
    left.style.alignItems = 'center';
    left.style.gap = '10px';
    left.style.minWidth = '0';
    left.style.animation = 'none';
    left.style.transition = 'none';

    // Keep one real image in the header instead of replacing it every
    // mutation. Legacy keeps its existing icon source; the non-Legacy
    // Impostor viewer uses the repository's V4icon.png asset.
    var logo = left.querySelector('#neo-game-header-logo');
    if (!logo) {
      logo = document.createElement('img');
      logo.id = 'neo-game-header-logo';
      logo.alt = '';
      logo.draggable = false;
      logo.loading = 'eager';
      logo.decoding = 'async';
      logo.style.display = 'block';
      logo.style.visibility = 'visible';
      logo.style.width = '30px';
      logo.style.height = '30px';
      logo.style.flex = '0 0 30px';
      logo.style.objectFit = 'contain';
      logo.style.objectPosition = 'center';
      logo.style.imageRendering = 'auto';
      logo.style.position = 'relative';
      logo.style.pointerEvents = 'none';
      logo.style.background = 'transparent';
      logo.style.border = '0';
      left.insertBefore(logo, parts.title);
    }

    if (desiredIcon) {
      // Resolve once before comparing. HTMLImageElement.src is always an
      // absolute URL, so comparing it directly to a relative path causes
      // the browser to reload the same image on every React mutation.
      var desiredIconResolved = desiredIcon;
      try { desiredIconResolved = new URL(desiredIcon, document.baseURI).href; } catch (_) {}
      if (logo.src !== desiredIconResolved) logo.src = desiredIconResolved;
    }
    if (!desiredIcon) {
      logo.style.display = 'none';
    } else {
      logo.style.display = 'block';
      logo.style.visibility = 'visible';
    }

    // Hide the app's generic icon, leaving the real game icon.
    var children = left.children;
    for (var ci = 0; ci < children.length; ci++) {
      var child = children[ci];
      if (child !== logo && child !== parts.title && child.tagName === 'DIV') {
        child.style.display = 'none';
      }
    }

    var desiredTitle =
      selectedGame === 'sonic-unofficial' ? SONIC_UNOFFICIAL_TITLE :
      selectedGame === 'sonic' ? SONIC_VIEWER_TITLE :
      selectedGame === 'hank' ? THIRD_TITLE :
      selectedGame === 'impostor' ? VIEWER_TITLE :
      selectedGame === 'vs-impostor' ? FOURTH_TITLE :
      selectedGame === 'tricky' ? FIFTH_TITLE :
      selectedGame === 'tricky-clowned-out' ? SIXTH_TITLE :
      selectedGame === 'bloodbath' ? 'FNF:BLOODBATH' :
      selectedGame === 'suggestions' ? SUGGESTIONS_TITLE :
      selectedGame === 'cuphead' ? CUPHEAD_TITLE :
      selectedGame === 'minecraft-eaglercraft' ? EAGLERCRAFT_TITLE :
      selectedGame === 'minecraft-pe' ? MINECRAFT_PE_TITLE :
      selectedGame === 'vs-rewrite' ? VS_REWRITE_TITLE :
      selectedGame === 'vs-fleetway' ? VS_FLEETWAY_TITLE :
      selectedGame === 'wednesdays-infidelity' ? WEDNESDAY_TITLE :
      selectedGame === 'buckshot-roulette' ? BUCKSHOT_TITLE :
      selectedGame === 'clover-pit' ? CLOVER_PIT_TITLE :
      selectedGame === 'indie-cross' ? INDIE_CROSS_TITLE :
      selectedGame === 'mario-madness' ? MARIO_MADNESS_TITLE :
      selectedGame === 'vs-kapi' ? VS_KAPI_TITLE :
      selectedGame === 'sonic-mania' ? SONIC_MANIA_TITLE :
      selectedGame === 'ultrakill' ? ULTRAKILL_TITLE :
      parts.title.textContent;

    if (parts.title.textContent !== desiredTitle) parts.title.textContent = desiredTitle;
    parts.title.title = desiredTitle;
    parts.title.style.display = 'block';
    parts.title.style.minWidth = '0';
    parts.title.style.maxWidth = 'calc(100vw - 270px)';
    parts.title.style.whiteSpace = 'nowrap';
    parts.title.style.overflow = 'hidden';
    parts.title.style.textOverflow = 'ellipsis';
    parts.title.style.position = 'relative';
    parts.title.style.left = 'auto';
    parts.title.style.top = 'auto';
    parts.title.style.transform = 'none';
    parts.title.style.margin = '0';
    parts.title.style.padding = '0';
  }

  function getViewerDownloadInfo(selectedGame, stage, titleElement) {
    var fileTargets = {
      'tricky': {
        url: '/game/Friday%20Night%20Funkin%27_%20vs.%20Tricky.html',
        filename: 'Vs Tricky.html',
        title: 'Vs Tricky'
      },
      'vs-impostor': {
        url: '/game/Friday%20Night%20Funkin%20VS%20Impostor%20v4.html',
        filename: 'Vs Impostor V4.html',
        title: 'Vs Impostor'
      },
      'cuphead': {
        url: '/game/Cuphead.html',
        filename: 'Cuphead.html',
        title: 'Cuphead'
      },
      'minecraft-eaglercraft': {
        url: EAGLERCRAFT_BASE_GAME_URL,
        filename: 'Minecraft Eaglercraft 26.2.html',
        title: EAGLERCRAFT_TITLE
      },
      'minecraft-pe': {
        url: MINECRAFT_PE_GAME_URL,
        filename: 'Minecraft Pocket Edition.html',
        title: MINECRAFT_PE_TITLE
      },
      'vs-rewrite': {
        url: '/game/VS%20Rewrite_%20ROUND%202.html',
        filename: 'Vs Rewrite Round 2.html',
        title: 'Vs. Rewrite'
      },
      'vs-fleetway': {
        url: VS_FLEETWAY_GAME_URL,
        filename: 'Vs Fleetway.html',
        title: VS_FLEETWAY_TITLE
      },
      'wednesdays-infidelity': {
        url: WEDNESDAY_GAME_URL,
        filename: "Wednesday's Infidelity.html",
        title: WEDNESDAY_TITLE
      },
      'buckshot-roulette': {
        url: BUCKSHOT_GAME_URL,
        filename: 'Buckshot Roulette.html',
        title: BUCKSHOT_TITLE
      },
      'clover-pit': {
        url: CLOVER_PIT_GAME_URL,
        filename: 'Clover Pit.html',
        title: CLOVER_PIT_TITLE
      },
      'indie-cross': {
        url: INDIE_CROSS_GAME_URL,
        filename: 'Indie Cross.html',
        title: INDIE_CROSS_TITLE
      },
      'mario-madness': {
        url: MARIO_MADNESS_GAME_URL,
        filename: "Mario's Madness.html",
        title: MARIO_MADNESS_TITLE
      },
      'vs-kapi': {
        url: VS_KAPI_GAME_URL,
        filename: 'Vs Kapi.html',
        title: VS_KAPI_TITLE
      },
      'sonic-mania': {
        url: SONIC_MANIA_GAME_URL,
        filename: 'Sonic Mania.html',
        title: SONIC_MANIA_TITLE
      },
      'ultrakill': {
        url: ULTRAKILL_GAME_URL,
        filename: 'ULTRAKILL.html',
        title: ULTRAKILL_TITLE
      }
    };

    var hostedTargets = {
      'impostor': {
        url: GAME_URL,
        filename: 'VS Impostor Legacy.html',
        title: VIEWER_TITLE
      },
      'hank': {
        url: HANK_GAME_URL,
        filename: 'Vs Accelerant Hank.html',
        title: THIRD_TITLE
      },
      'bloodbath': {
        url: 'https://southparkbloodbath.runs-at.dev/',
        filename: 'FNF Bloodbath.html',
        title: 'FNF:BLOODBATH'
      },
      'suggestions': {
        url: 'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=Zpnr9TaTM0uIlZmCQlsT7S2ip5XeBZhAmcOwOQXPHFhUMVVPWFhXUE9ON1kwVTlSMkdYMExTRlcyRS4u',
        filename: 'Neo Suggestions.html',
        title: 'Suggestions'
      }
    };

    // Sonic.EXE contains two separately hosted builds. Always include both,
    // even when one build is currently open in the viewer.
    if (selectedGame === 'sonic') {
      return {
        downloads: [
          {
            url: SONIC_OLD_BUILD_URL,
            filename: 'Sonic EXE - Old Build 2.0.html',
            title: 'Sonic.EXE Old Build 2.0'
          },
          {
            url: SONIC_RESTORED_BUILD_URL,
            filename: 'Sonic EXE - Restored Build 4.0.3.00.html',
            title: 'Sonic.EXE Restored Build 4.0.3.00'
          }
        ]
      };
    }

    // Collect every distinct web address exposed by this game's viewer, not
    // just the first iframe. This supports future games with several sites or
    // build variants inside the same viewer.
    var frameChoices = [];
    var seenFrameUrls = Object.create(null);
    if (stage) {
      var frames = stage.querySelectorAll('iframe[src]');
      for (var i = 0; i < frames.length; i++) {
        var frame = frames[i];
        var rawSrc = frame.getAttribute('src') || '';
        if (!rawSrc || rawSrc === 'about:blank' || /^(javascript|data|blob):/i.test(rawSrc)) continue;

        var resolvedSrc;
        try { resolvedSrc = new URL(rawSrc, document.baseURI).href; } catch (_) { continue; }
        if (!/^https?:/i.test(resolvedSrc) || seenFrameUrls[resolvedSrc]) continue;
        seenFrameUrls[resolvedSrc] = true;

        var frameTitle = frame.getAttribute('title') ||
          (titleElement && exactText(titleElement)) ||
          ('Game website ' + (frameChoices.length + 1));
        var frameName = String(frameTitle).replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim();
        if (!frameName) frameName = 'Game website ' + (frameChoices.length + 1);
        frameChoices.push({url: resolvedSrc, label: frameName});
      }
    }

    if (frameChoices.length > 1) {
      var multiDownloads = [];
      var usedNames = Object.create(null);
      for (var md = 0; md < frameChoices.length; md++) {
        var frameChoice = frameChoices[md];
        var multiName = String(frameChoice.label || ('Game website ' + (md + 1)))
          .replace(/[\\/:*?"<>|]+/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();
        if (!multiName) multiName = 'Game website ' + (md + 1);
        var nameKey = multiName.toLowerCase();
        usedNames[nameKey] = (usedNames[nameKey] || 0) + 1;
        if (usedNames[nameKey] > 1) multiName += ' (' + usedNames[nameKey] + ')';
        if (!/\.html?$/i.test(multiName)) multiName += '.html';
        multiDownloads.push({
          url: frameChoice.url,
          filename: multiName,
          title: frameChoice.label || multiName
        });
      }
      return {downloads: multiDownloads};
    }

    if (frameChoices.length === 1) {
      var singleFrame = frameChoices[0];
      var singleName = singleFrame.label.replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim();
      if (!/\.html?$/i.test(singleName)) singleName += '.html';
      return {url: singleFrame.url, filename: singleName, title: singleFrame.label};
    }

    if (fileTargets[selectedGame]) return fileTargets[selectedGame];
    if (hostedTargets[selectedGame]) return hostedTargets[selectedGame];

    return null;
  }

  function escapeHtmlAttribute(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function createHostedGameLauncher(title, url) {
    var safeTitle = escapeHtmlAttribute(title || 'Neo game');
    var safeUrl = escapeHtmlAttribute(url);
    return '<!doctype html>\n' +
      '<html lang="en"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">' +
      '<title>' + safeTitle + '</title>' +
      '<style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:#000}iframe{display:block;width:100%;height:100%;border:0;background:#000}</style>' +
      '</head><body><iframe src="' + safeUrl + '" title="' + safeTitle + '" allow="autoplay; fullscreen; gamepad; keyboard-map; pointer-lock" allowfullscreen></iframe></body></html>';
  }

  function createChoiceLauncher(title, choices) {
    var safeTitle = escapeHtmlAttribute(title || 'Neo game');
    var buttons = '';
    for (var i = 0; i < choices.length; i++) {
      var choice = choices[i];
      buttons += '<button type="button" data-game-url="' + escapeHtmlAttribute(choice.url) + '">' +
        escapeHtmlAttribute(choice.label) + '</button>';
    }
    return '<!doctype html><html lang="en"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>' + safeTitle + '</title><style>' +
      'html,body{margin:0;width:100%;height:100%;background:#111;color:#fff;font:16px Arial,sans-serif}' +
      'body{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px}' +
      'h1{font-size:22px;text-align:center}button{padding:14px 22px;border:0;border-radius:8px;background:#e54b35;color:#fff;font-weight:700;cursor:pointer}' +
      'iframe{display:none;position:fixed;inset:0;width:100%;height:100%;border:0;background:#000}' +
      '</style></head><body><h1>' + safeTitle + '</h1>' + buttons +
      '<iframe id="neo-downloaded-game" allow="autoplay; fullscreen; gamepad; keyboard-map; pointer-lock" allowfullscreen></iframe>' +
      '<script>document.querySelectorAll("button[data-game-url]").forEach(function(b){b.addEventListener("click",function(){var f=document.getElementById("neo-downloaded-game");f.src=b.getAttribute("data-game-url");f.style.display="block";document.body.style.overflow="hidden";});});</script>' +
      '</body></html>';
  }

  function triggerHtmlDownload(filename, html) {
    var blob = new Blob([html], {type:'text/html;charset=utf-8'});
    var blobUrl = URL.createObjectURL(blob);
    var anchor = document.createElement('a');
    anchor.href = blobUrl;
    anchor.download = filename;
    anchor.style.display = 'none';
    (document.body || document.documentElement).appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(function () {
      try { URL.revokeObjectURL(blobUrl); } catch (_) {}
    }, 15000);
  }

  function downloadOneViewerHtml(info) {
    if (!info || !info.url) return false;

    var resolved;
    try { resolved = new URL(info.url, document.baseURI); }
    catch (_) { return false; }

    if (resolved.origin === location.origin) {
      // Same-origin game pages are the original served HTML files. Download
      // those files separately so their base URLs and relative paths survive.
      var direct = document.createElement('a');
      direct.href = resolved.href;
      direct.download = info.filename || 'Neo game.html';
      direct.style.display = 'none';
      (document.body || document.documentElement).appendChild(direct);
      direct.click();
      direct.remove();
      return true;
    }

    // Cross-origin websites cannot generally be read by Neo due to browser
    // origin isolation, so download one standalone launcher per website.
    triggerHtmlDownload(
      info.filename || 'Neo game.html',
      createHostedGameLauncher(info.title || 'Neo game', resolved.href)
    );
    return true;
  }

  function downloadViewerHtml(selectedGame, stage, titleElement) {
    var info = getViewerDownloadInfo(selectedGame, stage, titleElement);
    if (!info) {
      try { window.alert('This game viewer does not expose an HTML page to download yet.'); } catch (_) {}
      return;
    }

    // Multi-site games download each website as its own separate HTML file.
    // Clicking this control is one user gesture; trigger every file directly
    // so the browser can apply its normal multiple-download permission.
    if (info.downloads && info.downloads.length) {
      var downloadedCount = 0;
      for (var i = 0; i < info.downloads.length; i++) {
        if (downloadOneViewerHtml(info.downloads[i])) downloadedCount++;
      }
      if (!downloadedCount) {
        try { window.alert('Could not prepare the game HTML downloads.'); } catch (_) {}
      }
      return;
    }

    if (!downloadOneViewerHtml(info)) {
      try { window.alert('Could not locate this game HTML page.'); } catch (_) {}
    }
  }

  function updateViewerControls(parts, root) {
    if (!parts || !parts.header) return;

    var header = parts.header;
    var selectedGame = getSelectedGame();

    header.style.position = 'relative';
    header.style.overflow = 'visible';
    header.style.pointerEvents = 'auto';

    // Keep the controls inside the actual viewer header so they stay aligned
    // with the bar and inherit its exact vertical position.
    var controls = header.querySelector('#neo-game-header-controls');
    if (!controls) {
      controls = document.createElement('div');
      controls.id = 'neo-game-header-controls';
      header.appendChild(controls);
    } else if (controls.parentElement !== header) {
      header.appendChild(controls);
    }

    header.style.pointerEvents = 'auto';
    controls.style.position = 'absolute';
    controls.style.right = '0';
    controls.style.top = '50%';
    controls.style.transform = 'translateY(-50%)';
    controls.style.display = 'flex';
    controls.style.alignItems = 'stretch';
    controls.style.justifyContent = 'flex-end';
    controls.style.gap = '0';
    controls.style.zIndex = '2147483647';
    controls.style.height = '44px';
    controls.style.width = '132px';
    controls.style.padding = '0';
    controls.style.margin = '0';
    controls.style.minWidth = '132px';
    controls.style.pointerEvents = 'auto';
    controls.style.overflow = 'visible';

    function makeButton(id, type, titleText) {
      var button = controls.querySelector('#' + id);
      if (!button) {
        button = document.createElement('button');
        button.id = id;
        button.className = 'neo-viewer-custom-control';
        button.type = 'button';
        controls.appendChild(button);
      }

      if (type === 'close') {
        button.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
      } else if (type === 'download') {
        button.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 3v12m0 0 5-5m-5 5-5-5M4 17v4h16v-4" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      } else {
        button.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M21 16v5h-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      }

      button.setAttribute('aria-label', titleText);
      button.title = titleText;
      // Compact controls with no gap, while keeping the entire button
      // itself clickable rather than only the SVG icon.
      button.style.width = '44px';
      button.style.height = '44px';
      button.style.minWidth = '44px';
      button.style.minHeight = '44px';
      button.style.padding = '0';
      button.style.margin = '0';
      button.style.display = 'flex';
      button.style.alignItems = 'center';
      button.style.justifyContent = 'center';
      button.style.cursor = 'pointer';
      button.style.pointerEvents = 'auto';
      button.style.visibility = 'visible';
      button.style.touchAction = 'manipulation';
      button.style.userSelect = 'none';
      button.style.opacity = '1';
      button.style.color = 'inherit';
      button.style.background = 'transparent';
      button.style.border = '0';
      button.style.borderRadius = '4px';
      button.style.position = 'relative';
      button.style.zIndex = '2147483647';
      return button;
    }

    var fullscreenButton = makeButton('neo-game-fullscreen', 'fullscreen', 'Fullscreen');
    var downloadButton = makeButton('neo-game-download-html', 'download', 'Download HTML');
    var closeButton = makeButton('neo-game-close', 'close', 'Exit');
    if (downloadButton.parentNode === controls && closeButton.parentNode === controls && downloadButton.nextSibling !== closeButton) {
      controls.insertBefore(downloadButton, closeButton);
    }

    function exitFullscreenNow() {
      var activeFullscreen =
        document.fullscreenElement ||
        document.webkitFullscreenElement ||
        document.mozFullScreenElement ||
        document.msFullscreenElement;
      if (!activeFullscreen) return false;
      try {
        var exit = document.exitFullscreen ||
          document.webkitExitFullscreen ||
          document.mozCancelFullScreen ||
          document.msExitFullscreen;
        if (exit) {
          var exitResult = exit.call(document);
          if (exitResult && typeof exitResult.catch === 'function') exitResult.catch(function () {});
        }
      } catch (_) {}
      return true;
    }

    function fullscreenNow() {
      if (exitFullscreenNow()) return;
      var targets = [];
      if (parts.stage) {
        var gameFrame =
          parts.stage.querySelector('#neo-sonic-old-build') ||
          parts.stage.querySelector('#neo-sonic-restored-build') ||
          parts.stage.querySelector('#neo-impostor-legacy-game') ||
          parts.stage.querySelector('#neo-impostor-v4-game') ||
          parts.stage.querySelector('#neo-accelerant-hank-game') ||
          parts.stage.querySelector('#neo-vs-fleetway-game') ||
          parts.stage.querySelector('#neo-wednesdays-infidelity-game') ||
          parts.stage.querySelector('#neo-ultrakill-game');
        if (gameFrame) targets.push(gameFrame);
        targets.push(parts.stage);
      }
      if (root) targets.push(root);
      if (document.documentElement) targets.push(document.documentElement);
      for (var ti = 0; ti < targets.length; ti++) {
        var target = targets[ti];
        if (!target) continue;
        var request =
          target.requestFullscreen ||
          target.webkitRequestFullscreen ||
          target.mozRequestFullScreen ||
          target.msRequestFullscreen;
        if (!request) continue;
        try {
          var result = request.call(target);
          if (result && typeof result.catch === 'function') result.catch(function () {});
          return;
        } catch (_) {}
      }
    }

    function closeViewerNow() {
      exitFullscreenNow();

      var liveClose = null;
      try {
        var candidates = Array.prototype.slice.call(
          header.querySelectorAll('button:not(.neo-viewer-custom-control)')
        );
        for (var li = candidates.length - 1; li >= 0; li--) {
          var candidate = candidates[li];
          var label = ((candidate.getAttribute('aria-label') || '') + ' ' + (candidate.title || '')).toLowerCase();
          if (label.indexOf('close') !== -1 || label.indexOf('exit') !== -1) {
            liveClose = candidate;
            break;
          }
        }
        if (!liveClose && candidates.length) liveClose = candidates[candidates.length - 1];
      } catch (_) {}

      if (getSelectedGame()) setSelectedGame('');

      try {
        if (liveClose && liveClose !== closeButton) {
          liveClose.click();
        } else if (header.__neoNativeClose &&
                   header.__neoNativeClose.isConnected &&
                   header.__neoNativeClose !== closeButton) {
          header.__neoNativeClose.click();
        }
      } catch (_) {}
    }

    // Handle the pointer on the control strip itself, not the small SVG icon.
    // Every point in each 60px slot is a real activation area.
    if (!controls.__neoPointerBound) {
      controls.__neoPointerBound = true;
      controls.addEventListener('pointerdown', function (event) {
        var target = event.target && event.target.closest
          ? event.target.closest('.neo-viewer-custom-control')
          : null;
        if (!target) return;
        event.preventDefault();
        event.stopPropagation();
        try {
          if (target === fullscreenButton) fullscreenNow();
          else if (target === downloadButton) downloadViewerHtml(selectedGame, parts.stage, parts.title);
          else if (target === closeButton) closeViewerNow();
        } catch (_) {}
      }, true);
      controls.addEventListener('mousedown', function (event) {
        if (event.button !== 0) return;
        var target = event.target && event.target.closest
          ? event.target.closest('.neo-viewer-custom-control')
          : null;
        if (!target) return;
        event.preventDefault();
        event.stopPropagation();
      }, true);
    }

    fullscreenButton.onclick = function (event) {
      event.preventDefault();
      event.stopPropagation();
    };
    downloadButton.onclick = function (event) {
      event.preventDefault();
      event.stopPropagation();
    };
    closeButton.onclick = function (event) {
      event.preventDefault();
      event.stopPropagation();
    };

    // Preserve the actual native close handler for generic viewers.
    // This lets the current X close placeholder/non-special viewers too.
    if (!header.__neoNativeClose) {
      var nativeCandidates = Array.prototype.slice.call(header.querySelectorAll('button:not(.neo-viewer-custom-control)'));
      for (var nc = nativeCandidates.length - 1; nc >= 0; nc--) {
        var candidate = nativeCandidates[nc];
        var label = ((candidate.getAttribute('aria-label') || '') + ' ' + (candidate.title || '')).toLowerCase();
        if (label.indexOf('close') !== -1 || label.indexOf('exit') !== -1) {
          header.__neoNativeClose = candidate;
          break;
        }
      }
      if (!header.__neoNativeClose && nativeCandidates.length) {
        header.__neoNativeClose = nativeCandidates[nativeCandidates.length - 1];
      }
    }

    // The old native viewer bar controls are hidden so there is exactly one
    // visible X and one visible Fullscreen button.
    var nativeButtons = header.querySelectorAll('button:not(.neo-viewer-custom-control)');
    for (var i = 0; i < nativeButtons.length; i++) {
      nativeButtons[i].style.display = 'none';
      nativeButtons[i].style.visibility = 'hidden';
      nativeButtons[i].style.pointerEvents = 'none';
    }
  }

  function embedSonicOldBuild(stage) {
    if (!stage || getSelectedGame() !== 'sonic') return;
    if (getComputedStyle(stage).position === 'static') stage.style.position = 'relative';
    stage.style.overflow = 'hidden';

    var shell = stage.querySelector('#neo-sonic-buttons-shell');
    if (shell) {
      shell.style.display = 'none';
      shell.style.visibility = 'hidden';
      shell.style.pointerEvents = 'none';
    }

    var iframe = stage.querySelector('#neo-sonic-old-build');
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = 'neo-sonic-old-build';
      iframe.src = SONIC_OLD_BUILD_URL;
      iframe.title = 'Sonic.EXE 2.0 Old Build';
      iframe.allow = 'autoplay; fullscreen; gamepad; keyboard-map; pointer-lock';
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('playsinline', '');
      iframe.setAttribute('scrolling', 'no');
      iframe.style.position = 'absolute';
      iframe.style.inset = '0';
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.border = '0';
      iframe.style.margin = '0';
      iframe.style.padding = '0';
      iframe.style.display = 'block';
      iframe.style.background = '#000';
      iframe.style.zIndex = '1';
      stage.appendChild(iframe);
    }
  }

  function embedSonicRestoredBuild(stage) {
    if (!stage || getSelectedGame() !== 'sonic') return;
    if (getComputedStyle(stage).position === 'static') stage.style.position = 'relative';
    stage.style.overflow = 'hidden';

    var shell = stage.querySelector('#neo-sonic-buttons-shell');
    if (shell) {
      shell.style.display = 'none';
      shell.style.visibility = 'hidden';
      shell.style.pointerEvents = 'none';
    }

    var iframe = stage.querySelector('#neo-sonic-restored-build');
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = 'neo-sonic-restored-build';
      iframe.src = SONIC_RESTORED_BUILD_URL;
      iframe.title = 'Sonic.EXE V4 Restored Build';
      iframe.allow = 'autoplay; fullscreen; gamepad; keyboard-map; pointer-lock';
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('playsinline', '');
      iframe.setAttribute('scrolling', 'no');
      iframe.style.position = 'absolute';
      iframe.style.inset = '0';
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.border = '0';
      iframe.style.margin = '0';
      iframe.style.padding = '0';
      iframe.style.display = 'block';
      iframe.style.background = '#000';
      iframe.style.zIndex = '1';
      stage.appendChild(iframe);
    }
  }

  function setupSonicUnofficialPlaceholder(stage) {
    if (!stage || getSelectedGame() !== 'sonic-unofficial') return;
    if (getComputedStyle(stage).position === 'static') stage.style.position = 'relative';
    stage.style.overflow = 'hidden';
    stage.style.background = '#000';
    var notice = stage.querySelector('#neo-sonic-unofficial-checkbacksoon');
    if (!notice) {
      notice = document.createElement('img');
      notice.id = 'neo-sonic-unofficial-checkbacksoon';
      notice.alt = 'Sonic.EXE Unofficial — Check back soon';
      notice.draggable = false;
      notice.decoding = 'async';
      notice.loading = 'eager';
      notice.src = '/assets/checkbacksoon!.png';
      notice.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:center;display:block;z-index:6;background:#000;pointer-events:none;';
      stage.appendChild(notice);
    }
    var children = stage.children;
    for (var i = 0; i < children.length; i++) {
      var child = children[i];
      if (child === notice) continue;
      child.style.visibility = 'hidden';
      child.style.pointerEvents = 'none';
    }
  }

  function setupSonicButtons(stage) {
    if (!stage || getSelectedGame() !== 'sonic') return;
    if (getComputedStyle(stage).position === 'static') stage.style.position = 'relative';

    var activeBuild = stage.getAttribute('data-neo-sonic-active-build');
    if (activeBuild === 'old') {
      embedSonicOldBuild(stage);
      return;
    }
    if (activeBuild === 'restored') {
      embedSonicRestoredBuild(stage);
      return;
    }

    var shell = stage.querySelector('#neo-sonic-buttons-shell');
    if (!shell) {
      shell = document.createElement('div');
      shell.id = 'neo-sonic-buttons-shell';
      shell.style.position = 'absolute';
      shell.style.inset = '0';
      shell.style.pointerEvents = 'none';
      shell.style.zIndex = '8';
      stage.appendChild(shell);

      function createSeparateButton(id, label, box) {
        var button = document.createElement('button');
        button.type = 'button';
        button.id = id;
        button.className = 'neo-sonic-separate-button';
        button.setAttribute('aria-label', label);
        button.title = label;
        button.style.position = 'absolute';
        button.style.boxSizing = 'border-box';
        button.style.padding = '0';
        button.style.margin = '0';
        button.style.border = '0';
        button.style.outline = '0';
        button.style.background = 'transparent';
        button.style.cursor = 'pointer';
        button.style.pointerEvents = 'auto';
        button.style.overflow = 'hidden';
        button.style.borderRadius = '18px';
        button.style.transition = 'filter .14s ease, box-shadow .14s ease, transform .14s ease';
        button.dataset.srcX = String(box.x);
        button.dataset.srcY = String(box.y);
        button.dataset.srcW = String(box.w);
        button.dataset.srcH = String(box.h);

        var image = document.createElement('img');
        image.src = '/assets/sonic.exe_buttons.png';
        image.alt = '';
        image.draggable = false;
        image.style.position = 'absolute';
        image.style.maxWidth = 'none';
        image.style.pointerEvents = 'none';
        image.style.userSelect = 'none';
        button.appendChild(image);

        button.addEventListener('mouseenter', function () {
          this.style.filter = 'brightness(1.14) drop-shadow(0 0 10px rgba(255,70,70,.55))';
          this.style.boxShadow = '0 0 18px rgba(255,60,60,.30)';
          this.style.transform = 'scale(1.018)';
        });
        button.addEventListener('mouseleave', function () {
          this.style.filter = 'none';
          this.style.boxShadow = 'none';
          this.style.transform = 'scale(1)';
        });
        button.addEventListener('mousedown', function () {
          this.style.transform = 'scale(.988)';
        });
        button.addEventListener('mouseup', function () {
          this.style.transform = 'scale(1.018)';
        });
        button.addEventListener('click', function (event) {
          event.preventDefault();
          event.stopPropagation();
          if (id === 'neo-sonic-button-old') {
            stage.setAttribute('data-neo-sonic-active-build', 'old');
            embedSonicOldBuild(stage);
            return;
          }
          if (id === 'neo-sonic-button-restored') {
            stage.setAttribute('data-neo-sonic-active-build', 'restored');
            embedSonicRestoredBuild(stage);
            return;
          }
          var detail = { id:id, label:label };
          try {
            stage.dispatchEvent(new CustomEvent('neo-sonic-button-click', {
              bubbles:true,
              detail:detail
            }));
          } catch (_) {}
        });
        shell.appendChild(button);
        return button;
      }

      // Exact bounds of the two button graphics in sonic.exe_buttons.png
      // (1095 x 647): left button x=33..534, right button x=562..1064,
      // both spanning y=250..414.
      createSeparateButton('neo-sonic-button-old', 'Old build version 2.0', {
        x:33, y:250, w:502, h:165
      });
      createSeparateButton('neo-sonic-button-restored', 'Restored build latest 4.0.3.00', {
        x:562, y:250, w:503, h:165
      });
    }

    var stageRect = stage.getBoundingClientRect();
    if (stageRect.width <= 0 || stageRect.height <= 0) return;

    var sourceW = 1095, sourceH = 647;
    // Match the PNG's contain behavior exactly, then crop each separate
    // button from the same source image.
    var scale = Math.min(stageRect.width / sourceW, stageRect.height / sourceH);
    var displayedW = sourceW * scale;
    var displayedH = sourceH * scale;
    var offsetX = (stageRect.width - displayedW) / 2;
    var offsetY = (stageRect.height - displayedH) / 2;

    var buttons = shell.querySelectorAll('.neo-sonic-separate-button');
    for (var i = 0; i < buttons.length; i++) {
      var button = buttons[i];
      var x = Number(button.dataset.srcX);
      var y = Number(button.dataset.srcY);
      var w = Number(button.dataset.srcW);
      var h = Number(button.dataset.srcH);
      var left = offsetX + x * scale;
      var top = offsetY + y * scale;
      var width = w * scale;
      var height = h * scale;

      button.style.left = left + 'px';
      button.style.top = top + 'px';
      button.style.width = width + 'px';
      button.style.height = height + 'px';

      var image = button.querySelector('img');
      image.style.width = displayedW + 'px';
      image.style.height = displayedH + 'px';
      image.style.left = (-x * scale) + 'px';
      image.style.top = (-y * scale) + 'px';
    }

    shell.style.display = 'block';
    shell.style.visibility = 'visible';
  }

  function embedVsImpostorV4(stage) {
    if (!stage || getSelectedGame() !== 'vs-impostor') return;
    if (getComputedStyle(stage).position === 'static') stage.style.position = 'relative';
    stage.style.overflow = 'hidden';
    stage.style.backgroundImage = 'none';
    stage.style.backgroundColor = '#000';

    var shell = stage.querySelector('#neo-impostor-selection-buttons');
    if (shell) {
      shell.style.display = 'none';
      shell.style.visibility = 'hidden';
      shell.style.pointerEvents = 'none';
    }

    var iframe = stage.querySelector('#neo-impostor-v4-game');
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = 'neo-impostor-v4-game';
      iframe.src = './game/Friday Night Funkin VS Impostor v4.html?v=neo-cdn-failover-43b4d5';
      iframe.title = 'Friday Night Funkin VS Impostor V4';
      iframe.allow = 'autoplay; fullscreen; gamepad; keyboard-map; pointer-lock';
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('playsinline', '');
      iframe.setAttribute('scrolling', 'no');
      iframe.style.position = 'absolute';
      iframe.style.inset = '0';
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.border = '0';
      iframe.style.margin = '0';
      iframe.style.padding = '0';
      iframe.style.display = 'block';
      iframe.style.background = '#000';
      iframe.style.zIndex = '1';
      iframe.style.colorScheme = 'dark';
      stage.appendChild(iframe);
    } else {
      iframe.style.display = 'block';
      iframe.style.visibility = 'visible';
      iframe.style.pointerEvents = 'auto';
    }
  }

  function setupImpostorSelection(stage) {
    if (!stage || getSelectedGame() !== 'vs-impostor') return;

    if (getComputedStyle(stage).position === 'static') stage.style.position = 'relative';
    stage.style.overflow = 'hidden';
    stage.style.backgroundColor = '#000';
    stage.style.backgroundImage = 'url("https://raw.githubusercontent.com/Redev325/Neo-websitebrowser/main/assets/impselection.png")';
    stage.style.backgroundRepeat = 'no-repeat';
    stage.style.backgroundPosition = 'center center';
    stage.style.backgroundSize = 'contain';

    var shell = stage.querySelector('#neo-impostor-selection-buttons');
    if (!shell) {
      shell = document.createElement('div');
      shell.id = 'neo-impostor-selection-buttons';
      shell.style.position = 'absolute';
      shell.style.inset = '0';
      shell.style.pointerEvents = 'none';
      shell.style.zIndex = '12';
      shell.style.overflow = 'hidden';
      stage.appendChild(shell);

      function createSelectionButton(id, label, box) {
        var button = document.createElement('button');
        button.type = 'button';
        button.id = id;
        button.className = 'neo-impostor-selection-button';
        button.setAttribute('aria-label', label);
        button.title = label;

        button.style.position = 'absolute';
        button.style.boxSizing = 'border-box';
        button.style.padding = '0';
        button.style.margin = '0';
        button.style.border = '0';
        button.style.outline = '0';
        button.style.background = 'transparent';
        button.style.cursor = 'pointer';
        button.style.pointerEvents = 'auto';
        button.style.overflow = 'hidden';
        button.style.borderRadius = '999px';
        button.style.transformOrigin = 'center center';
        button.style.transition = 'transform .14s ease';
        button.dataset.srcX = String(box.x);
        button.dataset.srcY = String(box.y);
        button.dataset.srcW = String(box.w);
        button.dataset.srcH = String(box.h);

        // Crop the exact button artwork from the same source image. This
        // preserves the image underneath while letting the visible button
        // itself receive the Sonic-style hover filter.
        var image = document.createElement('img');
        image.src = 'https://raw.githubusercontent.com/Redev325/Neo-websitebrowser/main/assets/impselection.png';
        image.alt = '';
        image.draggable = false;
        image.style.position = 'absolute';
        image.style.maxWidth = 'none';
        image.style.pointerEvents = 'none';
        image.style.userSelect = 'none';
        image.style.display = 'block';
        button.appendChild(image);

        button.addEventListener('mouseenter', function () {
          this.style.transform = 'scale(1.018)';
          image.style.filter = 'brightness(1.14) drop-shadow(0 0 10px rgba(255,70,70,.55))';
        });

        button.addEventListener('mouseleave', function () {
          this.style.transform = 'scale(1)';
          image.style.filter = 'none';
        });

        button.addEventListener('mousedown', function (event) {
          if (event.button !== 0) return;
          this.style.transform = 'scale(.988)';
        });

        button.addEventListener('mouseup', function () {
          this.style.transform = 'scale(1.018)';
        });

        // Keep the artwork above the background but do not add a square
        // overlay or border around the button.
        button.addEventListener('click', function (event) {
          event.preventDefault();
          event.stopPropagation();

          // The two choices are one selection screen. Pressing either
          // button hides the entire pair for this viewer session.
          // Dismiss the complete pair for the rest of this viewer
          // session. It is reset when the viewer is closed/reopened.
          window.__neoImpostorSelectionDismissed = true;

          var selectionShell = stage.querySelector('#neo-impostor-selection-buttons');
          if (selectionShell) {
            selectionShell.style.display = 'none';
            selectionShell.style.visibility = 'hidden';
            selectionShell.style.pointerEvents = 'none';
          }

          if (id === 'neo-impostor-selection-v4') {
            embedVsImpostorV4(stage);
            return;
          }
        });

        shell.appendChild(button);
      }

      // Exact source-image coordinates (1095 x 647) for the two rounded
      // Vs Impostor selection buttons in impselection.png.
      createSelectionButton('neo-impostor-selection-v4', 'Play Impostor V4', {
        x: 336, y: 234, w: 430, h: 102
      });
      createSelectionButton('neo-impostor-selection-redot', 'Play Impostor Reboot (Updog)', {
        x: 336, y: 399, w: 430, h: 103
      });
    }

    var stageRect = stage.getBoundingClientRect();
    if (stageRect.width <= 0 || stageRect.height <= 0) return;

    var sourceW = 1095, sourceH = 647;
    var scale = Math.min(stageRect.width / sourceW, stageRect.height / sourceH);
    var displayedW = sourceW * scale;
    var displayedH = sourceH * scale;
    var offsetX = (stageRect.width - displayedW) / 2;
    var offsetY = (stageRect.height - displayedH) / 2;

    var buttons = shell.querySelectorAll('.neo-impostor-selection-button');
    for (var i = 0; i < buttons.length; i++) {
      var button = buttons[i];
      var x = Number(button.dataset.srcX);
      var y = Number(button.dataset.srcY);
      var w = Number(button.dataset.srcW);
      var h = Number(button.dataset.srcH);

      button.style.left = (offsetX + x * scale) + 'px';
      button.style.top = (offsetY + y * scale) + 'px';
      button.style.width = (w * scale) + 'px';
      button.style.height = (h * scale) + 'px';

      var image = button.querySelector('img');
      image.style.width = displayedW + 'px';
      image.style.height = displayedH + 'px';
      image.style.left = (-x * scale) + 'px';
      image.style.top = (-y * scale) + 'px';
    }

    if (window.__neoImpostorSelectionDismissed) {
      shell.style.display = 'none';
      shell.style.visibility = 'hidden';
      shell.style.pointerEvents = 'none';
    } else {
      shell.style.display = 'block';
      shell.style.visibility = 'visible';
      shell.style.pointerEvents = 'auto';
    }
  }

  function embedBloodbathEnglish(stage) {
    if (!stage || getSelectedGame() !== 'bloodbath') return;
    if (getComputedStyle(stage).position === 'static') stage.style.position = 'relative';
    stage.style.overflow = 'hidden';
    stage.style.backgroundImage = 'none';
    stage.style.backgroundColor = '#000';

    var shell = stage.querySelector('#neo-bloodbath-selection-buttons');
    if (shell) {
      shell.style.display = 'none';
      shell.style.visibility = 'hidden';
      shell.style.pointerEvents = 'none';
    }

    var iframe = stage.querySelector('#neo-bloodbath-eng-game');
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = 'neo-bloodbath-eng-game';
      iframe.src = 'https://southparkbloodbath.runs-at.dev/';
      iframe.title = 'FNF:BLOODBATH';
      iframe.allow = 'autoplay; fullscreen; gamepad; keyboard-map; pointer-lock';
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('playsinline', '');
      iframe.setAttribute('scrolling', 'no');
      iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      iframe.style.position = 'absolute';
      iframe.style.inset = '0';
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.border = '0';
      iframe.style.margin = '0';
      iframe.style.padding = '0';
      iframe.style.display = 'block';
      iframe.style.background = '#000';
      iframe.style.zIndex = '20';
      stage.appendChild(iframe);
    } else {
      iframe.style.display = 'block';
      iframe.style.visibility = 'visible';
      iframe.style.pointerEvents = 'auto';
    }
  }

  function setupBloodbathSelection(stage) {
    if (!stage || getSelectedGame() !== 'bloodbath') return;
    if (window.__neoBloodbathEngStarted || stage.querySelector('#neo-bloodbath-eng-game')) {
      window.__neoBloodbathEngStarted = true;
      embedBloodbathEnglish(stage);
      return;
    }
    if (getComputedStyle(stage).position === 'static') stage.style.position = 'relative';
    stage.style.overflow = 'hidden';
    stage.style.backgroundColor = '#000';
    stage.style.backgroundImage = 'url("/bloodbathchoice.png?v=1")';
    stage.style.backgroundRepeat = 'no-repeat';
    stage.style.backgroundPosition = 'center center';
    stage.style.backgroundSize = 'contain';

    var shell = stage.querySelector('#neo-bloodbath-selection-buttons');
    if (!shell) {
      shell = document.createElement('div');
      shell.id = 'neo-bloodbath-selection-buttons';
      shell.style.position = 'absolute';
      shell.style.inset = '0';
      shell.style.pointerEvents = 'none';
      shell.style.zIndex = '12';
      shell.style.overflow = 'hidden';
      stage.appendChild(shell);

      function createBloodbathButton(id, label, box, launchesGame) {
        var button = document.createElement('button');
        button.type = 'button';
        button.id = id;
        button.className = 'neo-bloodbath-choice-button';
        button.setAttribute('aria-label', label);
        button.title = label;
        button.style.position = 'absolute';
        button.style.boxSizing = 'border-box';
        button.style.padding = '0';
        button.style.margin = '0';
        button.style.border = '0';
        button.style.outline = '0';
        button.style.background = 'transparent';
        button.style.cursor = 'pointer';
        button.style.pointerEvents = 'auto';
        button.style.overflow = 'hidden';
        button.style.borderRadius = '999px';
        button.style.transformOrigin = 'center center';
        button.style.transition = 'transform .14s ease, filter .14s ease';
        button.dataset.srcX = String(box.x);
        button.dataset.srcY = String(box.y);
        button.dataset.srcW = String(box.w);
        button.dataset.srcH = String(box.h);

        var image = document.createElement('img');
        image.src = '/bloodbathchoice.png?v=1';
        image.alt = '';
        image.draggable = false;
        image.style.position = 'absolute';
        image.style.maxWidth = 'none';
        image.style.pointerEvents = 'none';
        image.style.userSelect = 'none';
        image.style.display = 'block';
        button.appendChild(image);

        button.addEventListener('mouseenter', function () {
          this.style.transform = 'scale(1.018)';
          image.style.filter = 'brightness(1.16) saturate(1.12) drop-shadow(0 0 12px rgba(255,35,35,.78))';
        });
        button.addEventListener('mouseleave', function () {
          this.style.transform = 'scale(1)';
          image.style.filter = 'none';
        });
        button.addEventListener('mousedown', function (event) {
          if (event.button !== 0) return;
          this.style.transform = 'scale(.985)';
        });
        button.addEventListener('mouseup', function () {
          this.style.transform = 'scale(1.018)';
        });
        button.addEventListener('click', function (event) {
          event.preventDefault();
          event.stopPropagation();
          // Spanish and New Version remain visible, hoverable choices, but
          // only the English build is connected to a playable game.
          if (!launchesGame) return;
          window.__neoBloodbathEngStarted = true;
          embedBloodbathEnglish(stage);
        });

        shell.appendChild(button);
      }

      // Button hit areas match the three pill-shaped choices in bloodbathchoice.png
      // (source image: 1095 x 768). All three animate on hover; only ENG launches.
      createBloodbathButton('neo-bloodbath-choice-eng', 'BLOODBATH ENG', {
        x: 72, y: 316, w: 460, h: 141
      }, true);
      createBloodbathButton('neo-bloodbath-choice-span', 'BLOODBATH SPAN', {
        x: 554, y: 316, w: 470, h: 142
      }, false);
      createBloodbathButton('neo-bloodbath-choice-new', 'NEW VERSION', {
        x: 325, y: 461, w: 475, h: 143
      }, false);
    }

    var stageRect = stage.getBoundingClientRect();
    if (stageRect.width <= 0 || stageRect.height <= 0) return;

    var sourceW = 1095, sourceH = 768;
    var scale = Math.min(stageRect.width / sourceW, stageRect.height / sourceH);
    var displayedW = sourceW * scale;
    var displayedH = sourceH * scale;
    var offsetX = (stageRect.width - displayedW) / 2;
    var offsetY = (stageRect.height - displayedH) / 2;

    var buttons = shell.querySelectorAll('.neo-bloodbath-choice-button');
    for (var i = 0; i < buttons.length; i++) {
      var button = buttons[i];
      var x = Number(button.dataset.srcX);
      var y = Number(button.dataset.srcY);
      var w = Number(button.dataset.srcW);
      var h = Number(button.dataset.srcH);
      button.style.left = (offsetX + x * scale) + 'px';
      button.style.top = (offsetY + y * scale) + 'px';
      button.style.width = (w * scale) + 'px';
      button.style.height = (h * scale) + 'px';

      var image = button.querySelector('img');
      image.style.width = displayedW + 'px';
      image.style.height = displayedH + 'px';
      image.style.left = (-x * scale) + 'px';
      image.style.top = (-y * scale) + 'px';
    }

    shell.style.display = 'block';
    shell.style.visibility = 'visible';
    shell.style.pointerEvents = 'auto';
  }

  function embedImpostor(root, stage) {
    if (!root || !stage || getSelectedGame() !== 'impostor') return;
    if (getComputedStyle(stage).position === 'static') stage.style.position = 'relative';
    stage.style.overflow = 'hidden';
    var iframe = stage.querySelector('#neo-impostor-legacy-game');
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = 'neo-impostor-legacy-game';
      iframe.title = 'VS Impostor: Legacy';
      iframe.allow = 'autoplay; fullscreen; gamepad; keyboard-map; pointer-lock';
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('playsinline', '');
      iframe.setAttribute('scrolling', 'no');
      iframe.style.position = 'absolute';
      iframe.style.inset = '0';
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.border = '0';
      iframe.style.margin = '0';
      iframe.style.padding = '0';
      iframe.style.display = 'block';
      iframe.style.background = '#000';
      iframe.style.zIndex = '1';
      stage.appendChild(iframe);
    }

    // Always enforce the currently configured Legacy host, including when
    // Neo reuses an iframe created by an older viewer script.
    var desiredGameUrl = GAME_URL;
    try { desiredGameUrl = new URL(GAME_URL, document.baseURI).href; } catch (_) {}
    if (iframe.src !== desiredGameUrl) iframe.src = GAME_URL;
    iframe.title = 'VS Impostor: Legacy';
    iframe.style.display = 'block';
    iframe.style.visibility = 'visible';
    iframe.style.pointerEvents = 'auto';
  }

  function embedTricky(root, stage) {
    if (!root || !stage || getSelectedGame() !== 'tricky') return;
    if (getComputedStyle(stage).position === 'static') stage.style.position = 'relative';
    stage.style.overflow = 'hidden';
    var iframe = stage.querySelector('#neo-tricky-game');
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = 'neo-tricky-game';
      iframe.src = './game/Friday%20Night%20Funkin%27_%20vs.%20Tricky.html';
      iframe.title = 'Vs Tricky';
      iframe.allow = 'autoplay; fullscreen; gamepad; keyboard-map; pointer-lock';
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('playsinline', '');
      iframe.setAttribute('scrolling', 'no');
      iframe.style.position = 'absolute';
      iframe.style.inset = '0';
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.border = '0';
      iframe.style.margin = '0';
      iframe.style.padding = '0';
      iframe.style.display = 'block';
      iframe.style.background = '#000';
      iframe.style.zIndex = '1';
      stage.appendChild(iframe);
    }
  }

  function embedHank(root, stage) {
    if (!root || !stage || getSelectedGame() !== 'hank') return;
    if (getComputedStyle(stage).position === 'static') stage.style.position = 'relative';
    stage.style.overflow = 'hidden';

    var iframe = stage.querySelector('#neo-accelerant-hank-game');
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = 'neo-accelerant-hank-game';
      iframe.src = HANK_GAME_URL;
      iframe.title = 'Vs Accelerant Hank';
      iframe.allow = 'autoplay; fullscreen; gamepad; keyboard-map; pointer-lock';
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('playsinline', '');
      iframe.setAttribute('scrolling', 'no');
      iframe.style.position = 'absolute';
      iframe.style.inset = '0';
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.border = '0';
      iframe.style.margin = '0';
      iframe.style.padding = '0';
      iframe.style.display = 'block';
      iframe.style.background = '#808080';
      iframe.style.zIndex = '1';
      stage.appendChild(iframe);
    }
  }

  function embedCuphead(root, stage) {
    if (!root || !stage || getSelectedGame() !== 'cuphead') return;
    if (getComputedStyle(stage).position === 'static') stage.style.position = 'relative';
    stage.style.overflow = 'hidden';
    stage.style.background = '#000';

    var iframe = stage.querySelector('#neo-cuphead-game');
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = 'neo-cuphead-game';
      iframe.src = '/game/Cuphead.html';
      iframe.title = CUPHEAD_TITLE;
      iframe.allow = 'autoplay; fullscreen; gamepad; keyboard-map; pointer-lock';
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('playsinline', '');
      iframe.setAttribute('scrolling', 'no');
      iframe.style.position = 'absolute';
      iframe.style.inset = '0';
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.border = '0';
      iframe.style.margin = '0';
      iframe.style.padding = '0';
      iframe.style.display = 'block';
      iframe.style.background = '#000';
      iframe.style.zIndex = '1';
      stage.appendChild(iframe);
    }
  }

  function setupEaglercraftSelection(stage) {
    if (!stage || getSelectedGame() !== 'minecraft-eaglercraft') return;
    if (getComputedStyle(stage).position === 'static') stage.style.position = 'relative';
    stage.style.overflow = 'hidden';
    stage.style.backgroundColor = '#000';
    stage.style.backgroundImage = 'url("' + MINECRAFT_SELECTION_IMAGE + '?v=20261211")';
    stage.style.backgroundRepeat = 'no-repeat';
    stage.style.backgroundPosition = 'center center';
    stage.style.backgroundSize = 'contain';

    var runningFrame = stage.querySelector('#neo-minecraft-eaglerforge-game, #neo-minecraft-eaglercraft-base-game');
    if (runningFrame) {
      runningFrame.style.display = 'block';
      runningFrame.style.visibility = 'visible';
      runningFrame.style.pointerEvents = 'auto';
      runningFrame.style.zIndex = '20';
      return;
    }

    var shell = stage.querySelector('#neo-minecraft-selection-buttons');
    if (!shell) {
      shell = document.createElement('div');
      shell.id = 'neo-minecraft-selection-buttons';
      shell.style.position = 'absolute';
      shell.style.inset = '0';
      shell.style.pointerEvents = 'none';
      shell.style.zIndex = '12';
      shell.style.overflow = 'hidden';
      stage.appendChild(shell);

      function createMinecraftChoice(id, label, box, action) {
        var button = document.createElement('button');
        button.type = 'button';
        button.id = id;
        button.className = 'neo-minecraft-choice-button';
        button.setAttribute('aria-label', label);
        button.title = label;
        button.style.position = 'absolute';
        button.style.boxSizing = 'border-box';
        button.style.padding = '0';
        button.style.margin = '0';
        button.style.border = '0';
        button.style.outline = '0';
        button.style.background = 'transparent';
        button.style.cursor = 'pointer';
        button.style.pointerEvents = 'auto';
        button.style.overflow = 'hidden';
        button.style.borderRadius = '999px';
        button.style.transformOrigin = 'center center';
        button.style.transition = 'transform .14s ease, filter .14s ease';
        button.dataset.srcX = String(box.x);
        button.dataset.srcY = String(box.y);
        button.dataset.srcW = String(box.w);
        button.dataset.srcH = String(box.h);

        var image = document.createElement('img');
        image.src = MINECRAFT_SELECTION_IMAGE + '?v=20261211';
        image.alt = '';
        image.draggable = false;
        image.style.position = 'absolute';
        image.style.maxWidth = 'none';
        image.style.pointerEvents = 'none';
        image.style.userSelect = 'none';
        image.style.display = 'block';
        button.appendChild(image);

        button.addEventListener('mouseenter', function () {
          this.style.transform = 'scale(1.025)';
          image.style.filter = 'brightness(1.22) saturate(1.18) drop-shadow(0 0 12px rgba(255,35,35,.85))';
        });
        button.addEventListener('mouseleave', function () {
          this.style.transform = 'scale(1)';
          image.style.filter = 'none';
        });
        button.addEventListener('mousedown', function (event) {
          if (event.button !== 0) return;
          this.style.transform = 'scale(.985)';
        });
        button.addEventListener('mouseup', function () {
          this.style.transform = 'scale(1.025)';
        });
        button.addEventListener('click', function (event) {
          event.preventDefault();
          event.stopPropagation();
          action(stage, shell);
        });
        shell.appendChild(button);
      }

      // The supplied selection image is 1095 x 615. Left = base game;
      // right = the mod-installer build.
      createMinecraftChoice('neo-minecraft-base-choice', 'Minecraft — Eaglercraft 26.2 (Base Game)', {
        x: 112, y: 263, w: 335, h: 125
      }, function (targetStage, selectionShell) {
        selectionShell.style.display = 'none';
        selectionShell.style.visibility = 'hidden';
        selectionShell.style.pointerEvents = 'none';
        targetStage.style.backgroundImage = 'none';
        var iframe = targetStage.querySelector('#neo-minecraft-eaglercraft-base-game');
        if (!iframe) {
          iframe = document.createElement('iframe');
          iframe.id = 'neo-minecraft-eaglercraft-base-game';
          iframe.title = 'Minecraft — Eaglercraft 26.2';
          iframe.src = EAGLERCRAFT_BASE_GAME_URL;
          iframe.loading = 'eager';
          iframe.referrerPolicy = 'strict-origin-when-cross-origin';
          iframe.allow = 'autoplay; fullscreen; gamepad; keyboard-map; pointer-lock';
          iframe.setAttribute('allowfullscreen', '');
          iframe.setAttribute('playsinline', '');
          iframe.setAttribute('scrolling', 'no');
          iframe.style.position = 'absolute';
          iframe.style.inset = '0';
          iframe.style.width = '100%';
          iframe.style.height = '100%';
          iframe.style.border = '0';
          iframe.style.margin = '0';
          iframe.style.padding = '0';
          iframe.style.display = 'block';
          iframe.style.visibility = 'visible';
          iframe.style.pointerEvents = 'auto';
          iframe.style.background = '#000';
          iframe.style.zIndex = '20';
          targetStage.appendChild(iframe);
        }
      });
      createMinecraftChoice('neo-minecraft-mods-choice', 'Eaglercraft (Minecraft) with mod installer', {
        x: 653, y: 263, w: 325, h: 125
      }, function (targetStage, selectionShell) {
        selectionShell.style.display = 'none';
        selectionShell.style.visibility = 'hidden';
        selectionShell.style.pointerEvents = 'none';
        targetStage.style.backgroundImage = 'none';
        var iframe = targetStage.querySelector('#neo-minecraft-eaglerforge-game');
        if (!iframe) {
          iframe = document.createElement('iframe');
          iframe.id = 'neo-minecraft-eaglerforge-game';
          iframe.title = 'Eaglercraft (Minecraft) with mod installer';
          iframe.src = '/game/Minecraftmods.html';
          iframe.loading = 'eager';
          iframe.referrerPolicy = 'strict-origin-when-cross-origin';
          iframe.allow = 'autoplay; fullscreen; gamepad; keyboard-map; pointer-lock';
          iframe.setAttribute('allowfullscreen', '');
          iframe.setAttribute('playsinline', '');
          iframe.setAttribute('scrolling', 'no');
          iframe.style.position = 'absolute';
          iframe.style.inset = '0';
          iframe.style.width = '100%';
          iframe.style.height = '100%';
          iframe.style.border = '0';
          iframe.style.margin = '0';
          iframe.style.padding = '0';
          iframe.style.display = 'block';
          iframe.style.visibility = 'visible';
          iframe.style.pointerEvents = 'auto';
          iframe.style.background = '#000';
          iframe.style.zIndex = '20';
          targetStage.appendChild(iframe);
        }
      });
    }

    var stageRect = stage.getBoundingClientRect();
    if (stageRect.width <= 0 || stageRect.height <= 0) return;
    var sourceW = 1095, sourceH = 615;
    var scale = Math.min(stageRect.width / sourceW, stageRect.height / sourceH);
    var displayedW = sourceW * scale;
    var displayedH = sourceH * scale;
    var offsetX = (stageRect.width - displayedW) / 2;
    var offsetY = (stageRect.height - displayedH) / 2;
    var buttons = shell.querySelectorAll('.neo-minecraft-choice-button');
    for (var i = 0; i < buttons.length; i++) {
      var button = buttons[i];
      var x = Number(button.dataset.srcX);
      var y = Number(button.dataset.srcY);
      var w = Number(button.dataset.srcW);
      var h = Number(button.dataset.srcH);
      button.style.left = (offsetX + x * scale) + 'px';
      button.style.top = (offsetY + y * scale) + 'px';
      button.style.width = (w * scale) + 'px';
      button.style.height = (h * scale) + 'px';
      var image = button.querySelector('img');
      image.style.width = displayedW + 'px';
      image.style.height = displayedH + 'px';
      image.style.left = (-x * scale) + 'px';
      image.style.top = (-y * scale) + 'px';
    }
    shell.style.display = 'block';
    shell.style.visibility = 'visible';
    shell.style.pointerEvents = 'auto';
  }

  function embedMinecraftPE(root, stage) {
    if (!root || !stage || getSelectedGame() !== 'minecraft-pe') return;
    if (getComputedStyle(stage).position === 'static') stage.style.position = 'relative';
    stage.style.overflow = 'hidden';
    stage.style.background = '#000';

    var iframe = stage.querySelector('#neo-minecraft-pe-game');
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = 'neo-minecraft-pe-game';
      iframe.src = MINECRAFT_PE_GAME_URL;
      iframe.title = MINECRAFT_PE_TITLE;
      iframe.allow = 'autoplay; fullscreen; gamepad; keyboard-map; pointer-lock';
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('playsinline', '');
      iframe.setAttribute('scrolling', 'no');
      iframe.style.position = 'absolute';
      iframe.style.inset = '0';
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.border = '0';
      iframe.style.margin = '0';
      iframe.style.padding = '0';
      iframe.style.display = 'block';
      iframe.style.background = '#000';
      iframe.style.zIndex = '1';
      stage.appendChild(iframe);
    }
  }

  function embedVsRewrite(root, stage) {
    if (!root || !stage || getSelectedGame() !== 'vs-rewrite') return;
    if (getComputedStyle(stage).position === 'static') stage.style.position = 'relative';
    stage.style.overflow = 'hidden';
    stage.style.background = '#000';

    var iframe = stage.querySelector('#neo-vs-rewrite-game');
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = 'neo-vs-rewrite-game';
      iframe.src = '/game/VS%20Rewrite_%20ROUND%202.html';
      iframe.title = VS_REWRITE_TITLE;
      iframe.allow = 'autoplay; fullscreen; gamepad; keyboard-map; pointer-lock';
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('playsinline', '');
      iframe.setAttribute('scrolling', 'no');
      iframe.style.position = 'absolute';
      iframe.style.inset = '0';
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.border = '0';
      iframe.style.margin = '0';
      iframe.style.padding = '0';
      iframe.style.display = 'block';
      iframe.style.background = '#000';
      iframe.style.zIndex = '1';
      stage.appendChild(iframe);
    }
  }

  function embedVsFleetway(root, stage) {
    if (!root || !stage || getSelectedGame() !== 'vs-fleetway') return;
    if (getComputedStyle(stage).position === 'static') stage.style.position = 'relative';
    stage.style.overflow = 'hidden';
    stage.style.background = '#000';

    var iframe = stage.querySelector('#neo-vs-fleetway-game');
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = 'neo-vs-fleetway-game';
      iframe.src = VS_FLEETWAY_GAME_URL;
      iframe.title = VS_FLEETWAY_TITLE;
      iframe.allow = 'autoplay; fullscreen; gamepad; keyboard-map; pointer-lock';
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('playsinline', '');
      iframe.setAttribute('scrolling', 'no');
      iframe.style.position = 'absolute';
      iframe.style.inset = '0';
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.border = '0';
      iframe.style.margin = '0';
      iframe.style.padding = '0';
      iframe.style.display = 'block';
      iframe.style.background = '#000';
      iframe.style.zIndex = '1';
      stage.appendChild(iframe);
    } else {
      iframe.style.display = 'block';
      iframe.style.visibility = 'visible';
      iframe.style.pointerEvents = 'auto';
    }
  }

  function embedWednesdaysInfidelity(root, stage) {
    if (!root || !stage || getSelectedGame() !== 'wednesdays-infidelity') return;
    if (getComputedStyle(stage).position === 'static') stage.style.position = 'relative';
    stage.style.overflow = 'hidden';
    stage.style.background = '#000';

    var iframe = stage.querySelector('#neo-wednesdays-infidelity-game');
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = 'neo-wednesdays-infidelity-game';
      iframe.src = WEDNESDAY_GAME_URL;
      iframe.title = WEDNESDAY_TITLE;
      iframe.allow = 'autoplay; fullscreen; gamepad; keyboard-map; pointer-lock';
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('playsinline', '');
      iframe.setAttribute('scrolling', 'no');
      iframe.style.position = 'absolute';
      iframe.style.inset = '0';
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.border = '0';
      iframe.style.margin = '0';
      iframe.style.padding = '0';
      iframe.style.display = 'block';
      iframe.style.background = '#000';
      iframe.style.zIndex = '1';
      stage.appendChild(iframe);
    } else {
      iframe.style.display = 'block';
      iframe.style.visibility = 'visible';
      iframe.style.pointerEvents = 'auto';
    }
  }


  function embedBuckshotRoulette(root, stage) {
    if (!root || !stage || getSelectedGame() !== 'buckshot-roulette') return;
    if (getComputedStyle(stage).position === 'static') stage.style.position = 'relative';
    stage.style.overflow = 'hidden';
    stage.style.background = '#000';
    var iframe = stage.querySelector('#neo-buckshot-roulette-game');
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = 'neo-buckshot-roulette-game';
      iframe.src = BUCKSHOT_GAME_URL;
      iframe.title = BUCKSHOT_TITLE;
      iframe.allow = 'autoplay; fullscreen; gamepad; keyboard-map; pointer-lock';
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('playsinline', '');
      iframe.setAttribute('scrolling', 'no');
      iframe.style.position = 'absolute';
      iframe.style.inset = '0';
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.border = '0';
      iframe.style.margin = '0';
      iframe.style.padding = '0';
      iframe.style.display = 'block';
      iframe.style.background = '#000';
      iframe.style.zIndex = '1';
      stage.appendChild(iframe);
    } else {
      iframe.style.display = 'block';
      iframe.style.visibility = 'visible';
      iframe.style.pointerEvents = 'auto';
    }
  }

  function embedCloverPit(root, stage) {
    if (!root || !stage || getSelectedGame() !== 'clover-pit') return;
    if (getComputedStyle(stage).position === 'static') stage.style.position = 'relative';
    stage.style.overflow = 'hidden';
    stage.style.background = '#000';
    var iframe = stage.querySelector('#neo-clover-pit-game');
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = 'neo-clover-pit-game';
      iframe.src = CLOVER_PIT_GAME_URL;
      iframe.title = CLOVER_PIT_TITLE;
      iframe.allow = 'autoplay; fullscreen; gamepad; keyboard-map; pointer-lock';
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('playsinline', '');
      iframe.setAttribute('scrolling', 'no');
      iframe.style.position = 'absolute';
      iframe.style.inset = '0';
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.border = '0';
      iframe.style.margin = '0';
      iframe.style.padding = '0';
      iframe.style.display = 'block';
      iframe.style.background = '#000';
      iframe.style.zIndex = '1';
      stage.appendChild(iframe);
    } else {
      iframe.style.display = 'block';
      iframe.style.visibility = 'visible';
      iframe.style.pointerEvents = 'auto';
    }
  }

  function embedLocalHtmlGame(root, stage, gameKey, frameId, gameUrl, gameTitle) {
    if (!root || !stage || getSelectedGame() !== gameKey) return;
    if (getComputedStyle(stage).position === 'static') stage.style.position = 'relative';
    stage.style.overflow = 'hidden';
    stage.style.background = '#000';

    var iframe = stage.querySelector('#' + frameId);
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = frameId;
      iframe.src = gameUrl;
      iframe.title = gameTitle;
      iframe.allow = 'autoplay; fullscreen; gamepad; keyboard-map; pointer-lock';
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('playsinline', '');
      iframe.setAttribute('scrolling', 'no');
      iframe.style.position = 'absolute';
      iframe.style.inset = '0';
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.border = '0';
      iframe.style.margin = '0';
      iframe.style.padding = '0';
      iframe.style.display = 'block';
      iframe.style.background = '#000';
      iframe.style.zIndex = '1';
      stage.appendChild(iframe);
    } else {
      iframe.style.display = 'block';
      iframe.style.visibility = 'visible';
      iframe.style.pointerEvents = 'auto';
    }
  }

  function embedSuggestionsForm(root, stage) {
    if (!root || !stage || getSelectedGame() !== 'suggestions') return;
    if (getComputedStyle(stage).position === 'static') stage.style.position = 'relative';
    stage.style.overflow = 'hidden';
    stage.style.background = '#fff';

    var iframe = stage.querySelector('#neo-suggestions-form');
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = 'neo-suggestions-form';
      iframe.src = 'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=Zpnr9TaTM0uIlZmCQlsT7S2ip5XeBZhAmcOwOQXPHFhUMVVPWFhXUE9ON1kwVTlSMkdYMExTRlcyRS4u';
      iframe.title = 'Suggestions';
      iframe.name = 'neo-suggestions-form';
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('loading', 'eager');
      iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      iframe.setAttribute('scrolling', 'auto');
      iframe.style.position = 'absolute';
      iframe.style.inset = '0';
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.minWidth = '0';
      iframe.style.minHeight = '0';
      iframe.style.border = '0';
      iframe.style.margin = '0';
      iframe.style.padding = '0';
      iframe.style.display = 'block';
      iframe.style.background = '#fff';
      iframe.style.zIndex = '1';
      stage.appendChild(iframe);
    }
  }

  function removeStrayGameIframe() {
    if (!isExplorePage() || getSelectedGame()) return;
    var frames = document.querySelectorAll('#neo-impostor-legacy-game, #neo-sonic-old-build, #neo-sonic-restored-build, #neo-accelerant-hank-game, #neo-tricky-game, #neo-suggestions-form, #neo-bloodbath-eng-game, #neo-cuphead-game, #neo-minecraft-pe-game, #neo-vs-rewrite-game, #neo-vs-fleetway-game, #neo-wednesdays-infidelity-game, #neo-buckshot-roulette-game, #neo-clover-pit-game, #neo-indie-cross-game, #neo-mario-madness-game, #neo-vs-kapi-game, #neo-sonic-mania-game');
    for (var i = 0; i < frames.length; i++) frames[i].remove();
  }

  function syncNativeCursorForViewer(active) {
    var root = document.documentElement;
    if (!root) return;

    var optimizationEnabled = root.hasAttribute('data-neo-game-optimization');
    var next = !!active && optimizationEnabled;
    if (root.__neoNativeCursorState === next) return;
    root.__neoNativeCursorState = next;

    root.classList.toggle('neo-native-cursor', next);

    // Remove any already-rendered Neo cursor effects while native mode is active.
    var cursor = document.getElementById('custom-cursor');
    if (next) {
      if (cursor) {
        cursor.style.display = 'none';
        cursor.style.visibility = 'hidden';
      }
      var effects = document.querySelectorAll('.cursor-trail-dot, .cursor-particle');
      for (var i = 0; i < effects.length; i++) effects[i].remove();
    } else if (cursor && window.__neoCursorHasMoved) {
      cursor.style.display = 'block';
      cursor.style.visibility = 'visible';
      if (typeof window.__neoCursorMouseX === 'number') cursor.style.left = window.__neoCursorMouseX + 'px';
      if (typeof window.__neoCursorMouseY === 'number') cursor.style.top = window.__neoCursorMouseY + 'px';
    }

    var frames = document.querySelectorAll('iframe');
    for (var f = 0; f < frames.length; f++) {
      try {
        frames[f].contentWindow.postMessage({source:'neo-browser-shell', nativeCursor:next}, '*');
      } catch (_) {}
    }
  }

  function bindViewerCursor(root) {
    if (!root || root.__neoCursorBound) return;
    root.__neoCursorBound = true;

    function enterViewer() {
      syncNativeCursorForViewer(true);
    }

    function leaveViewer() {
      if (document.fullscreenElement === root || document.webkitFullscreenElement === root) return;
      syncNativeCursorForViewer(false);
    }

    root.addEventListener('mouseenter', enterViewer, true);
    root.addEventListener('mouseleave', leaveViewer, true);
  }

  function simplifyViewer() {
    var root = findViewerRoot();
    if (!root) {
      syncNativeCursorForViewer(false);
      removeStrayGameIframe();
      return;
    }
    var selectedGame = getSelectedGame();
    // The current viewer bar must also be applied to regular Explore cards,
    // not only the three special embedded games.
    bindViewerCursor(root);
    // Start with the normal Neo cursor unless the mouse is already over the viewer.
    var currentX = typeof window.__neoCursorMouseX === 'number' ? window.__neoCursorMouseX : -1;
    var currentY = typeof window.__neoCursorMouseY === 'number' ? window.__neoCursorMouseY : -1;
    var rr = root.getBoundingClientRect();
    var overViewer = currentX >= rr.left && currentX <= rr.right && currentY >= rr.top && currentY <= rr.bottom;
    syncNativeCursorForViewer(overViewer || document.fullscreenElement === root || document.webkitFullscreenElement === root);
    var parts = getViewerParts(root);
    if (!parts) return;

    if (parts.title) {
      parts.title.setAttribute('data-neo-game-viewer-title', selectedGame || 'generic');
      if (selectedGame === 'sonic-unofficial' || selectedGame === 'sonic' || selectedGame === 'hank' || selectedGame === 'impostor' || selectedGame === 'vs-impostor' || selectedGame === 'tricky' || selectedGame === 'tricky-clowned-out' || selectedGame === 'suggestions' || selectedGame === 'bloodbath' || selectedGame === 'cuphead' || selectedGame === 'minecraft-eaglercraft' || selectedGame === 'minecraft-pe' || selectedGame === 'vs-rewrite' || selectedGame === 'vs-fleetway' || selectedGame === 'wednesdays-infidelity' || selectedGame === 'buckshot-roulette' || selectedGame === 'clover-pit' || selectedGame === 'indie-cross' || selectedGame === 'mario-madness' || selectedGame === 'vs-kapi' || selectedGame === 'sonic-mania' || selectedGame === 'ultrakill') {
        parts.title.textContent =
          selectedGame === 'sonic-unofficial' ? SONIC_UNOFFICIAL_TITLE :
      selectedGame === 'sonic' ? SONIC_VIEWER_TITLE :
          selectedGame === 'hank' ? THIRD_TITLE :
          selectedGame === 'impostor' ? VIEWER_TITLE :
          selectedGame === 'vs-impostor' ? FOURTH_TITLE :
          selectedGame === 'tricky' ? FIFTH_TITLE :
          selectedGame === 'tricky-clowned-out' ? SIXTH_TITLE :
          selectedGame === 'bloodbath' ? 'FNF:BLOODBATH' :
          selectedGame === 'suggestions' ? SUGGESTIONS_TITLE :
          selectedGame === 'cuphead' ? CUPHEAD_TITLE :
          selectedGame === 'minecraft-eaglercraft' ? EAGLERCRAFT_TITLE :
      selectedGame === 'minecraft-pe' ? MINECRAFT_PE_TITLE :
          selectedGame === 'vs-rewrite' ? VS_REWRITE_TITLE :
      selectedGame === 'vs-fleetway' ? VS_FLEETWAY_TITLE :
      selectedGame === 'wednesdays-infidelity' ? WEDNESDAY_TITLE :
          selectedGame === 'buckshot-roulette' ? BUCKSHOT_TITLE :
          selectedGame === 'clover-pit' ? CLOVER_PIT_TITLE :
      selectedGame === 'indie-cross' ? INDIE_CROSS_TITLE :
      selectedGame === 'mario-madness' ? MARIO_MADNESS_TITLE :
      selectedGame === 'vs-kapi' ? VS_KAPI_TITLE :
      selectedGame === 'sonic-mania' ? SONIC_MANIA_TITLE :
      selectedGame === 'ultrakill' ? ULTRAKILL_TITLE :
          parts.title.textContent;
        root.setAttribute('data-neo-game-viewer', selectedGame);
        updateViewerLogo(parts, selectedGame);
      } else {
        root.setAttribute('data-neo-game-viewer', 'generic');
        if (parts.title && exactText(parts.title) === FOURTH_TITLE) {
          updateViewerLogo(parts, 'vs-impostor');
        }
      }
    }

    // The game surface itself must remain fully interactive.
    if (parts.stage) {
      parts.stage.style.pointerEvents = 'auto';
      parts.stage.style.userSelect = 'none';
    }
    if (parts.stage) {
      var interactiveFrames = parts.stage.querySelectorAll('iframe');
      for (var pf = 0; pf < interactiveFrames.length; pf++) {
        interactiveFrames[pf].style.pointerEvents = 'auto';
      }
    }

    // Always apply the current X + Fullscreen viewer bar.
    updateViewerControls(parts, root);
    if (selectedGame === 'sonic') {
      setupSonicButtons(parts.stage);
    } else if (selectedGame === 'sonic-unofficial') {
      setupSonicUnofficialPlaceholder(parts.stage);
    } else {
      var unofficialNotice = parts.stage && parts.stage.querySelector('#neo-sonic-unofficial-checkbacksoon');
      if (unofficialNotice && selectedGame !== 'sonic-unofficial') unofficialNotice.remove();
      var oldSonic = parts.stage && parts.stage.querySelector('#neo-sonic-buttons-shell');
      if (oldSonic) oldSonic.remove();
      var oldSonicFrame = parts.stage && parts.stage.querySelector('#neo-sonic-old-build');
      if (oldSonicFrame) oldSonicFrame.remove();
      var restoredSonicFrame = parts.stage && parts.stage.querySelector('#neo-sonic-restored-build');
      if (restoredSonicFrame) restoredSonicFrame.remove();
      if (parts.stage) parts.stage.removeAttribute('data-neo-sonic-active-build');
    }
    if (selectedGame === 'vs-impostor') {
      // The non-Legacy Vs Impostor viewer is a selection screen: keep the
      // supplied artwork as the stage background and style its existing
      // buttons without replacing the image.
      setupImpostorSelection(parts.stage);
    } else if (selectedGame === 'impostor') {
      // Legacy keeps its existing embedded game and icon behavior.
      embedImpostor(root, parts.stage);
    }
    if (selectedGame === 'hank') embedHank(root, parts.stage);
    if (selectedGame === 'tricky') embedTricky(root, parts.stage);
    if (selectedGame === 'suggestions') embedSuggestionsForm(root, parts.stage);
    if (selectedGame === 'bloodbath') setupBloodbathSelection(parts.stage);
    if (selectedGame === 'cuphead') embedCuphead(root, parts.stage);
    if (selectedGame === 'minecraft-eaglercraft') setupEaglercraftSelection(parts.stage);
    if (selectedGame === 'minecraft-pe') embedMinecraftPE(root, parts.stage);
    if (selectedGame === 'vs-rewrite') embedVsRewrite(root, parts.stage);
    if (selectedGame === 'vs-fleetway') embedVsFleetway(root, parts.stage);
    if (selectedGame === 'wednesdays-infidelity') embedWednesdaysInfidelity(root, parts.stage);
    if (selectedGame === 'buckshot-roulette') embedBuckshotRoulette(root, parts.stage);
    if (selectedGame === 'clover-pit') embedCloverPit(root, parts.stage);
    if (selectedGame === 'indie-cross') embedLocalHtmlGame(root, parts.stage, 'indie-cross', 'neo-indie-cross-game', INDIE_CROSS_GAME_URL, INDIE_CROSS_TITLE);
    if (selectedGame === 'mario-madness') embedLocalHtmlGame(root, parts.stage, 'mario-madness', 'neo-mario-madness-game', MARIO_MADNESS_GAME_URL, MARIO_MADNESS_TITLE);
    if (selectedGame === 'vs-kapi') embedLocalHtmlGame(root, parts.stage, 'vs-kapi', 'neo-vs-kapi-game', VS_KAPI_GAME_URL, VS_KAPI_TITLE);
    if (selectedGame === 'sonic-mania') embedLocalHtmlGame(root, parts.stage, 'sonic-mania', 'neo-sonic-mania-game', SONIC_MANIA_GAME_URL, SONIC_MANIA_TITLE);
    if (selectedGame === 'ultrakill') embedLocalHtmlGame(root, parts.stage, 'ultrakill', 'neo-ultrakill-game', ULTRAKILL_GAME_URL, ULTRAKILL_TITLE);
  }

  function scheduleViewerActivation() {
    if (window.__neoViewerActivationTimer) clearTimeout(window.__neoViewerActivationTimer);
    var attempts = 0;
    function retry() {
      attempts++;
      try { simplifyViewer(); } catch (_) {}
      if (attempts < 30 && getSelectedGame()) {
        window.__neoViewerActivationTimer = setTimeout(retry, 50);
      } else {
        window.__neoViewerActivationTimer = null;
      }
    }
    retry();
  }

  function ensureOfficialLinksNavigation() {
    var nav = document.querySelector('aside nav');
    if (!nav || nav.querySelector('[data-neo-official-links-nav="true"]')) return;

    var link = document.createElement('a');
    link.href = '/OfficialLinks/';
    link.setAttribute('aria-label', 'Official Links');
    link.setAttribute('title', 'Official Links');
    link.setAttribute('data-neo-official-links-nav', 'true');
    link.className = 'neo-shine group relative w-10 h-10 flex items-center justify-center rounded-xl border border-transparent text-muted-foreground hover:text-foreground hover:bg-accent/10 transition-all duration-300';
    link.innerHTML =
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M10 13a5 5 0 0 0 7.07 0l3-3A5 5 0 0 0 13 2.93l-1.72 1.72"/>' +
      '<path d="M14 11a5 5 0 0 0-7.07 0l-3 3A5 5 0 0 0 11 21.07l1.72-1.72"/>' +
      '</svg>' +
      '<span class="pointer-events-none absolute left-full ml-2 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md bg-card border border-border/60 px-2 py-1 text-[11px] text-foreground opacity-0 group-hover:opacity-100 transition-opacity z-50">Official Links</span>';
    nav.appendChild(link);
  }

  function run() {
    try { ensureOfficialLinksNavigation(); } catch (_) {}
    if (!findViewerRoot()) {
      try { removeStaleFavoriteOverlays(); } catch (_) {}
      try { simplifyExplore(); } catch (_) {}
    }
    try { simplifyViewer(); } catch (_) {}
  }

  function removeStaleFavoriteOverlays() {
    var stale = document.querySelectorAll('.neo-old-favorite, .neo-restored-favorite-button, .neo-force-favorite');
    for (var i = 0; i < stale.length; i++) stale[i].remove();
  }

  function keepNativeCursorInViewer() {
    try {
      var root = findViewerRoot();
      if (!root) {
        syncNativeCursorForViewer(false);
        return;
      }
      var x = typeof window.__neoCursorMouseX === 'number' ? window.__neoCursorMouseX : -1;
      var y = typeof window.__neoCursorMouseY === 'number' ? window.__neoCursorMouseY : -1;
      var r = root.getBoundingClientRect();
      var inside = x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
      syncNativeCursorForViewer(inside || document.fullscreenElement === root || document.webkitFullscreenElement === root);
    } catch (_) {}
  }

  function start() {
    run();
    var queued = false;
    function schedule() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () {
        queued = false;
        run();
      });
    }
    try {
      new MutationObserver(function (mutations) {
        for (var i = 0; i < mutations.length; i++) {
          if (mutations[i].addedNodes && mutations[i].addedNodes.length) {
            schedule();
            break;
          }
        }
      }).observe(document.documentElement, {childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:['aria-label']});
    } catch (_) {}
    window.addEventListener('resize', schedule, {passive:true});
    document.addEventListener('fullscreenchange', keepNativeCursorInViewer);
    document.addEventListener('webkitfullscreenchange', keepNativeCursorInViewer);
    window.addEventListener('neo-game-optimization-changed', keepNativeCursorInViewer);
    document.addEventListener('mousemove', function (event) {
      window.__neoCursorMouseX = event.clientX;
      window.__neoCursorMouseY = event.clientY;
      window.__neoCursorHasMoved = true;
      var root = findViewerRoot();
      if (!root) {
        syncNativeCursorForViewer(false);
        return;
      }
      var r = root.getBoundingClientRect();
      var inside = event.clientX >= r.left && event.clientX <= r.right &&
                   event.clientY >= r.top && event.clientY <= r.bottom;
      syncNativeCursorForViewer(inside || document.fullscreenElement === root || document.webkitFullscreenElement === root);
    }, {passive:true});
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, {once:true});
  } else {
    start();
  }
})();
