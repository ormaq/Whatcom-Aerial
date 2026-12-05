'use strict';

(() => {
  const projects = window.whatcomProjects;
  const catalogTitle = 'Whatcom County Aerial Photography Catalog';
  const projectBySlug = new Map(projects.map(project => [project.slug, project]));
  const catalog = document.getElementById('catalog');
  const list = document.getElementById('year-list');
  const record = document.getElementById('record');
  const detailPane = document.getElementById('detail');
  const search = document.getElementById('search');
  const decade = document.getElementById('decade');
  const hideEarthExplorer = document.getElementById('hide-ee');
  const closeDetail = document.getElementById('close-detail');
  const mobile = window.matchMedia('(max-width:800px)');
  const dateFormat = new Intl.DateTimeFormat('en-US', {
    year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC'
  });

  let visibleProjects = [];
  let projectLinks = new Map();
  let selectedSlug = null;
  let browseScroll = 0;

  function values(value) {
    if (value == null || value === '') return [];
    return Array.isArray(value) ? value : [value];
  }

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function link(label, url) {
    const anchor = element('a', label);
    anchor.href = url;
    return anchor;
  }

  function disclosure(summary, content, className) {
    const details = element('details', null, className);
    details.append(element('summary', summary), ...content);
    return details;
  }

  function formatDate(value) {
    const text = String(value);
    if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return dateFormat.format(new Date(`${text}T12:00Z`));
    return text;
  }

  function projectDates(project) {
    const countsByDate = Object.entries(project.noaa?.countyCountsByDate || {});
    if (countsByDate.length > 1) {
      const dates = element('ul');
      for (const [date, count] of countsByDate.sort(([a], [b]) => a.localeCompare(b))) {
        const unit = count === 1 ? 'county-indexed frame' : 'county-indexed frames';
        dates.append(element('li', `${formatDate(date)} · ${count.toLocaleString('en-US')} ${unit}`));
      }
      return disclosure(`${countsByDate.length} dates with frame counts`, [dates], 'date-list');
    }
    const dates = values(project.dates).map(formatDate);
    if (dates.length < 5) return dates.join(' / ');
    return disclosure(`${dates.length} dates`, [element('p', dates.join(' · '))], 'date-list');
  }

  function normalized(text) {
    return String(text ?? '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[\u2010-\u2015]/g, '-').toLowerCase();
  }

  const searchIndex = new Map(projects.map(project => {
    const fields = [
      project.name, project.year, project.kind, ...values(project.aliases), project.agency,
      project.contractor, project.flightUnit, project.camera, project.archive, project.photography, project.scale,
      ...values(project.dates), ...values(project.notes),
      ...values(project.earthExplorer).map(entry => entry.project)
    ];
    const text = normalized(fields.join(' '));
    const codes = text.match(/\b[a-z0-9]+(?:[-/][a-z0-9]+)+\b/g) || [];
    return [project.slug, [text, ...codes.map(code => code.replace(/[-/]/g, ''))].join(' ')];
  }));

  function populateDecades() {
    const years = projects.map(project => project.year).filter(Number.isInteger);
    document.getElementById('year-span').textContent = `${Math.min(...years)}–${Math.max(...years)}`;
    const decades = [...new Set(years.map(year => Math.floor(year / 10) * 10))].sort((a, b) => a - b);
    for (const start of decades) {
      const option = element('option', `${start}s`);
      option.value = String(start);
      decade.append(option);
    }
    if (projects.some(project => !project.year)) {
      const option = element('option', 'Undated');
      option.value = 'unknown';
      decade.append(option);
    }
  }

  function recordSection(title) {
    const section = element('section', null, 'record-section');
    section.append(element('h3', title));
    record.append(section);
    return section;
  }

  function addFact(list, label, value) {
    if (!value) return;
    const fact = element('div', null, 'fact');
    const definition = element('dd');
    definition.append(value);
    fact.append(element('dt', label), definition);
    list.append(fact);
  }

  function appendFacts(project) {
    const facts = element('dl', null, 'facts');
    const aliases = values(project.aliases).filter(alias => alias !== project.name);
    addFact(facts, 'Project names and codes', aliases.join(', '));
    addFact(facts, project.dateLabel || 'Dates', projectDates(project));
    addFact(facts, 'Agency or original source', project.agency);
    if (project.contractor !== project.agency) addFact(facts, 'Photographer or contractor', project.contractor);
    addFact(facts, 'Flight unit', project.flightUnit);
    addFact(facts, 'Camera or sensor', project.camera);
    addFact(facts, 'Scale', project.scale);
    addFact(facts, 'Imagery', project.photography);
    addFact(facts, 'Archive or access', project.archive);
    if (facts.childElementCount) record.append(facts);
  }

  function appendPreview(preview) {
    const figure = element('figure', null, 'index-preview');
    const fullImage = link('', preview.url);
    const thumbnail = element('img');
    thumbnail.src = preview.image;
    thumbnail.alt = preview.alt;
    thumbnail.width = preview.width || 726;
    thumbnail.height = preview.height || 650;
    fullImage.append(thumbnail);
    const caption = element('figcaption');
    caption.append(link(preview.caption, preview.url));
    figure.append(fullImage, caption);
    record.append(figure);
  }

  function appendInventory(entries) {
    if (!entries?.length) return;
    const section = recordSection('EarthExplorer inventory');
    for (const entry of entries) {
      const box = element('div', null, 'data-note');
      box.append(element('strong', `Project ${entry.project}`));
      if (Number.isInteger(entry.recordCount)) {
        const count = entry.recordCount.toLocaleString('en-US');
        const unit = entry.recordCount === 1 ? 'frame' : 'frames';
        const subset = entry.projectRecordCount > entry.recordCount
          ? ` for this subset (${entry.projectRecordCount.toLocaleString('en-US')} across the project code)` : '';
        box.append(element('p', `${count} ${unit} in the reviewed export${subset}.`));
      }
      if (entry.usableFootprints > 0) {
        const inside = entry.countyFootprints.toLocaleString('en-US');
        const usable = entry.usableFootprints.toLocaleString('en-US');
        box.append(element('p', `${inside} of ${usable} indexed footprints intersect Whatcom County.`));
      } else if (Number.isInteger(entry.countyCenters)) {
        box.append(element('p', `${entry.countyCenters} camera centers fall inside Whatcom County. The four recorded corners repeat the center, so the frame boundaries are unknown.`));
      }
      if (entry.relationshipNote) box.append(element('p', entry.relationshipNote));
      if (typeof entry.extent === 'string' && entry.extent) {
        box.append(disclosure('Regional extent', [
          element('p', entry.extent), element('p', entry.extentMeaning || 'Approximate bounds of the reviewed records.')
        ]));
      }
      const dates = values(entry.dates).map(formatDate);
      if (dates.length) box.append(disclosure(`Exposure dates (${dates.length})`, [element('p', dates.join(' · '))]));
      if (entry.filmTypes?.length || entry.scales?.length) {
        const film = element('ul');
        if (entry.filmTypes?.length) film.append(element('li', entry.filmTypes.join(', ')));
        if (entry.scales?.length) {
          const ratios = entry.scales.map(scale => typeof scale === 'number' ? `1:${scale.toLocaleString('en-US')}` : scale);
          film.append(element('li', ratios.join(' · ')));
        }
        box.append(disclosure('Film and recorded scales', [film]));
      }
      section.append(box);
    }
  }

  function display(project) {
    selectedSlug = project?.slug || null;
    record.replaceChildren();
    for (const [slug, anchor] of projectLinks) {
      if (slug === selectedSlug) anchor.setAttribute('aria-current', 'page');
      else anchor.removeAttribute('aria-current');
    }
    if (!project) {
      record.append(element('h2', 'No matching projects', 'record-heading'));
      document.title = catalogTitle;
      return;
    }
    document.title = `${project.name} | ${catalogTitle}`;
    const label = [project.year || 'Undated', project.kind].filter(Boolean).join(' / ');
    record.append(element('p', label, 'eyebrow'), element('h2', project.name, 'record-heading'));
    appendFacts(project);
    if (project.preview) appendPreview(project.preview);
    const notes = values(project.notes);
    if (notes.length) {
      const section = recordSection('Project notes');
      for (const note of notes) section.append(element('p', note));
    }
    appendInventory(project.earthExplorer);
    if (project.sources?.length) {
      const sources = element('ul', null, 'sources');
      for (const source of project.sources) {
        const item = element('li');
        item.append(link(source.label, source.url));
        sources.append(item);
      }
      recordSection('Indexes and sources').append(sources);
    }
  }

  function permalink(project) {
    return `#project/${project.slug}`;
  }

  function linkedProject() {
    const prefix = '#project/';
    return location.hash.startsWith(prefix) ? projectBySlug.get(location.hash.slice(prefix.length)) : null;
  }

  function rebuildList() {
    const words = normalized(search.value).trim().split(/\s+/).filter(Boolean);
    const selectedDecade = decade.value;
    visibleProjects = projects.filter(project => {
      const projectDecade = project.year ? String(Math.floor(project.year / 10) * 10) : 'unknown';
      return (!selectedDecade || selectedDecade === projectDecade)
        && (!hideEarthExplorer.checked || !project.eeListed)
        && words.every(word => searchIndex.get(project.slug).includes(word));
    });
    const fragment = document.createDocumentFragment();
    let yearSection, lastYear;
    projectLinks = new Map();
    for (const project of visibleProjects) {
      if (!yearSection || project.year !== lastYear) {
        yearSection = element('section');
        yearSection.append(element('h3', project.year || 'Undated', 'year-heading'));
        fragment.append(yearSection);
        lastYear = project.year;
      }
      const anchor = link(project.name, permalink(project));
      anchor.className = 'project-item';
      anchor.dataset.project = project.slug;
      projectLinks.set(project.slug, anchor);
      yearSection.append(anchor);
    }
    if (!visibleProjects.length) {
      fragment.append(element('p', 'No matches. Change the filters or try another project name.', 'empty'));
    }
    list.replaceChildren(fragment);
    document.getElementById('results').textContent = `${visibleProjects.length} of ${projects.length} records`;
  }

  function openProject(project, moveFocus = false) {
    // Direct links and related projects may fall outside the active filters.
    if (!projectLinks.has(project.slug)) {
      search.value = '';
      decade.value = '';
      hideEarthExplorer.checked = false;
      rebuildList();
    }
    if (mobile.matches && !catalog.classList.contains('reading')) browseScroll = window.scrollY;
    catalog.classList.add('reading');
    closeDetail.hidden = false;
    display(project);
    if (moveFocus) {
      detailPane.focus({preventScroll: true});
      window.scrollTo(0, 0);
    }
  }

  function showBrowse(focusSlug) {
    const wasReading = catalog.classList.contains('reading');
    catalog.classList.remove('reading');
    if (mobile.matches && wasReading) {
      requestAnimationFrame(() => {
        window.scrollTo(0, browseScroll);
        (projectLinks.get(focusSlug) || search).focus({preventScroll: true});
      });
    }
  }

  function applyFilters() {
    rebuildList();
    const oldSelection = selectedSlug;
    const linked = linkedProject();
    if (location.hash.startsWith('#project/') && !projectLinks.has(linked?.slug)) {
      history.replaceState(null, '', location.pathname + location.search);
    }
    display(projectLinks.has(oldSelection) ? projectBySlug.get(oldSelection) : visibleProjects[0]);
    if (!linkedProject()) {
      history.replaceState({...history.state, whatcomBrowseProject: selectedSlug}, '');
    }
    if (!visibleProjects.length) showBrowse(oldSelection);
  }

  function followLocation(initial = false) {
    const project = linkedProject();
    if (project) {
      openProject(project);
      return;
    }
    const oldSelection = selectedSlug;
    const previous = history.state?.whatcomBrowseProject;
    const featured = '1938-wallace-aerial-surveys-nooksack-river';
    const defaultProject = initial && projectLinks.has(featured) ? projectBySlug.get(featured) : null;
    display(projectLinks.has(previous) ? projectBySlug.get(previous) : defaultProject || visibleProjects[0]);
    showBrowse(oldSelection);
  }

  function handleProjectClick(event) {
    const anchor = event.target.closest('a[href^="#project/"]');
    if (!anchor || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const project = projectBySlug.get(anchor.hash.slice('#project/'.length));
    if (!project) return;
    event.preventDefault();
    if (location.hash !== permalink(project)) {
      if (!linkedProject()) {
        history.replaceState({...history.state, whatcomBrowseProject: selectedSlug}, '');
      }
      history.pushState(null, '', permalink(project));
    }
    openProject(project, true);
  }

  list.addEventListener('click', handleProjectClick);
  record.addEventListener('click', handleProjectClick);

  closeDetail.addEventListener('click', () => {
    const returnTo = selectedSlug;
    history.pushState({whatcomBrowseProject: selectedSlug}, '', location.pathname + location.search);
    showBrowse(returnTo);
  });
  // Back/Forward between these entries changes the fragment. pushState clicks render directly.
  window.addEventListener('hashchange', () => followLocation());
  search.addEventListener('input', applyFilters);
  decade.addEventListener('change', applyFilters);
  hideEarthExplorer.addEventListener('change', applyFilters);

  populateDecades();
  rebuildList();
  followLocation(true);
})();
