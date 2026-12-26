/* ==========================================================================
   UNIVERSITY PORTAL — Role-Specific Sidebar & Topbar Navigation
   ========================================================================== */

const SIDEBAR_COLLAPSE_KEY = 'up_sidebar_collapsed';

const ROLE_MENUS = {
  student: [
    { sectionKey: 'sec_academic' },
    { labelKey: 'nav_dashboard', href: 'dashboard.html', icon: 'layout-dashboard' },
    { labelKey: 'nav_courses', href: 'courses.html', icon: 'book-open' },
    { labelKey: 'nav_timetable', href: 'timetable.html', icon: 'calendar-days' },
    { labelKey: 'nav_attendance', href: 'attendance.html', icon: 'user-check' },
    { labelKey: 'nav_grades', href: 'grades.html', icon: 'award' },
    { labelKey: 'nav_assignments', href: 'assignments.html', icon: 'file-check-2' },
    { sectionKey: 'sec_campus' },
    { labelKey: 'nav_announcements', href: 'announcements.html', icon: 'megaphone' },
    { labelKey: 'nav_fees', href: 'fees.html', icon: 'credit-card' },
    { labelKey: 'nav_documents', href: 'documents.html', icon: 'folder-open' },
    { labelKey: 'nav_profile', href: 'profile.html', icon: 'user' },
    { labelKey: 'nav_settings', href: 'settings.html', icon: 'settings' }
  ],
  teacher: [
    { sectionKey: 'sec_teaching' },
    { labelKey: 'nav_dashboard', href: 'teacher-dashboard.html', icon: 'layout-dashboard' },
    { labelKey: 'nav_classes', href: 'teacher-classes.html', icon: 'presentation' },
    { labelKey: 'nav_timetable', href: 'timetable.html', icon: 'calendar-days' },
    { labelKey: 'nav_stu_attendance', href: 'teacher-attendance.html', icon: 'user-check' },
    { labelKey: 'nav_assignments', href: 'teacher-assignments.html', icon: 'clipboard-list' },
    { labelKey: 'nav_grading', href: 'teacher-grading.html', icon: 'check-square' },
    { sectionKey: 'sec_directory' },
    { labelKey: 'nav_announcements', href: 'announcements.html', icon: 'megaphone' },
    { labelKey: 'nav_stu_directory', href: 'teacher-students.html', icon: 'users' },
    { labelKey: 'nav_profile', href: 'profile.html', icon: 'user' },
    { labelKey: 'nav_settings', href: 'settings.html', icon: 'settings' }
  ],
  staff: [
    { sectionKey: 'sec_admin' },
    { labelKey: 'nav_dashboard', href: 'staff-dashboard.html', icon: 'layout-dashboard' },
    { labelKey: 'nav_administration', href: 'staff-administration.html', icon: 'building-2' },
    { labelKey: 'nav_services', href: 'staff-services.html', icon: 'life-buoy' },
    { labelKey: 'nav_staff_directory', href: 'staff-directory.html', icon: 'contact' },
    { labelKey: 'nav_tasks', href: 'staff-tasks.html', icon: 'check-circle-2' },
    { sectionKey: 'sec_records' },
    { labelKey: 'nav_announcements', href: 'announcements.html', icon: 'megaphone' },
    { labelKey: 'nav_documents', href: 'documents.html', icon: 'folder-open' },
    { labelKey: 'nav_profile', href: 'profile.html', icon: 'user' },
    { labelKey: 'nav_settings', href: 'settings.html', icon: 'settings' }
  ]
};

function getCurrentPageFile() {
  const path = window.location.pathname;
  const file = path.split('/').pop() || 'index.html';
  return file;
}

function initNavigation(user) {
  if (!user) return;
  const t = window.PortalI18n ? window.PortalI18n.t : (k) => k;
  const currentFile = getCurrentPageFile();
  const menu = ROLE_MENUS[user.role] || [];
  const data = window.PortalData.getPortalData();
  const unreadCount = (data.announcements || []).filter(a => !a.read).length;

  // Restore desktop collapsed state
  if (localStorage.getItem(SIDEBAR_COLLAPSE_KEY) === 'true') {
    document.body.classList.add('sidebar-collapsed');
  }

  const sidebarRoot = document.getElementById('app-sidebar');
  if (sidebarRoot) {
    const navHtml = menu.map(item => {
      if (item.sectionKey) {
        return `<div class="nav-section-label">${t(item.sectionKey)}</div>`;
      }
      const label = t(item.labelKey);
      const isActive = currentFile === item.href ? 'active' : '';
      return `
        <a href="${item.href}" class="nav-item ${isActive}" title="${label}">
          <i data-lucide="${item.icon}"></i>
          <span>${label}</span>
        </a>
      `;
    }).join('');

    const rolePortalLabel = t(`portal_${user.role}`);
    sidebarRoot.innerHTML = `
      <div class="sidebar-brand">
        <a href="${window.PortalAuth.ROLE_HOME[user.role]}" class="brand-link">
          <div class="brand-logo">
            <img src="assets/icons/logo.svg" alt="${t('brand_full')}" width="24" height="24"/>
          </div>
          <div class="brand-text">
            <span class="brand-name">${t('brand_name')}</span>
            <span class="brand-sub">${t('brand_sub')}</span>
          </div>
        </a>
        <button class="sidebar-collapse-btn" id="collapse-sidebar-btn" title="Collapse sidebar" aria-label="Collapse sidebar">
          <i data-lucide="panel-left-close" style="width:16px;height:16px;"></i>
        </button>
      </div>
      <div class="sidebar-role-pill">
        <span>${rolePortalLabel}</span>
        <span style="opacity:0.75;">${user.id}</span>
      </div>
      <nav class="sidebar-nav" aria-label="Portal Navigation">
        ${navHtml}
      </nav>
      <div class="sidebar-footer">
        <button class="nav-item logout-btn" id="sidebar-logout-btn" style="width:100%;">
          <i data-lucide="log-out"></i>
          <span>${t('logout')}</span>
        </button>
      </div>
    `;
  }

  const topbarRoot = document.getElementById('app-topbar');
  if (topbarRoot) {
    const initials = window.PortalData.getInitials(user.name);
    const roleLabel = t(`role_${user.role}`);
    topbarRoot.innerHTML = `
      <div class="topbar-left">
        <button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Open menu">
          <i data-lucide="menu" style="width:18px;height:18px;"></i>
        </button>
        <button class="desktop-expand-btn" id="expand-sidebar-btn" title="Expand sidebar" aria-label="Expand sidebar">
          <i data-lucide="panel-left-open" style="width:16px;height:16px;"></i>
        </button>
        <div class="topbar-search">
          <i data-lucide="search"></i>
          <input type="text" id="global-search-input" placeholder="${t('search_placeholder')}" autocomplete="off" />
          <div class="search-results-popover" id="global-search-popover"></div>
        </div>
      </div>

      <div class="topbar-right">
        <button class="icon-btn" id="theme-toggle-btn" title="${t('color_theme')}" aria-label="${t('color_theme')}">
          <i data-lucide="moon"></i>
        </button>
        <button class="icon-btn" id="help-btn" title="${t('support_desk')}" aria-label="${t('support_desk')}">
          <i data-lucide="help-circle"></i>
        </button>

        <div class="dropdown-wrap">
          <button class="icon-btn" id="notif-toggle-btn" title="${t('notifications')}" aria-label="${t('notifications')}">
            <i data-lucide="bell"></i>
            ${unreadCount > 0 ? '<span class="notif-dot" id="notif-dot"></span>' : ''}
          </button>
          <div class="dropdown-menu notif-dropdown" id="notif-dropdown">
            <div class="notif-header">
              <strong class="text-sm">${t('notifications')} (${unreadCount})</strong>
              <a href="announcements.html" class="text-xs font-semibold" style="color:var(--color-primary);">${t('view_all')}</a>
            </div>
            <div class="notif-list">
              ${(data.announcements || []).slice(0, 4).map(a => `
                <a href="announcements.html" class="notif-item ${a.read ? '' : 'unread'}">
                  <div style="flex:1;">
                    <div class="text-xs font-semibold">${a.title}</div>
                    <div class="text-xs text-muted" style="margin-top:2px;">${a.category} • ${window.PortalData.formatDate(a.date)}</div>
                  </div>
                </a>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="dropdown-wrap">
          <button class="user-trigger" id="user-menu-btn">
            <div class="avatar">${initials}</div>
            <div class="user-meta">
              <div class="user-name">${user.name}</div>
              <div class="user-role">${roleLabel} • ${user.id}</div>
            </div>
            <i data-lucide="chevron-down" style="width:14px;height:14px;color:var(--text-muted);"></i>
          </button>
          <div class="dropdown-menu" id="user-dropdown">
            <a href="profile.html" class="dropdown-item"><i data-lucide="user" style="width:15px;height:15px;"></i> ${t('my_profile')}</a>
            <a href="settings.html" class="dropdown-item"><i data-lucide="settings" style="width:15px;height:15px;"></i> ${t('preferences')}</a>
            <div style="height:1px;background:var(--border-subtle);margin:6px 0;"></div>
            <button class="dropdown-item danger" id="topbar-logout-btn"><i data-lucide="log-out" style="width:15px;height:15px;"></i> ${t('sign_out')}</button>
          </div>
        </div>
      </div>
    `;
  }

  // Inject Footer with Language Switcher
  const mainWrapper = document.querySelector('.main-wrapper');
  if (mainWrapper && window.PortalI18n) {
    let footer = document.getElementById('app-footer');
    if (!footer) {
      footer = document.createElement('footer');
      footer.id = 'app-footer';
      footer.className = 'app-footer';
      mainWrapper.appendChild(footer);
    }
    footer.innerHTML = window.PortalI18n.buildFooterHtml();
    window.PortalI18n.bindLanguageButtons(footer);
  }

  // Mobile Backdrop
  let backdrop = document.getElementById('sidebar-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.id = 'sidebar-backdrop';
    backdrop.className = 'sidebar-backdrop';
    document.body.appendChild(backdrop);
  }

  // Wire Sidebar Collapse & Mobile Drawer
  const collapseBtn = document.getElementById('collapse-sidebar-btn');
  const expandBtn = document.getElementById('expand-sidebar-btn');
  const mobileBtn = document.getElementById('mobile-menu-btn');

  if (collapseBtn) {
    collapseBtn.addEventListener('click', () => {
      document.body.classList.add('sidebar-collapsed');
      localStorage.setItem(SIDEBAR_COLLAPSE_KEY, 'true');
    });
  }
  if (expandBtn) {
    expandBtn.addEventListener('click', () => {
      document.body.classList.remove('sidebar-collapsed');
      localStorage.setItem(SIDEBAR_COLLAPSE_KEY, 'false');
    });
  }
  if (mobileBtn) {
    mobileBtn.addEventListener('click', () => {
      sidebarRoot.classList.add('mobile-open');
      backdrop.classList.add('open');
    });
  }
  backdrop.addEventListener('click', () => {
    sidebarRoot.classList.remove('mobile-open');
    backdrop.classList.remove('open');
  });

  // Wire Logout
  ['sidebar-logout-btn', 'topbar-logout-btn'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', () => window.PortalAuth.logout());
  });

  // Wire Theme Toggle
  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = window.PortalData.toggleTheme();
      const modeName = next === 'dark' ? t('dark') : t('light');
      window.PortalUI.showToast(t('theme_updated'), `${t('switched_to')} ${modeName}.`);
    });
  }

  // Wire Help Modal
  const helpBtn = document.getElementById('help-btn');
  if (helpBtn) {
    helpBtn.addEventListener('click', () => {
      window.PortalUI.showToast(t('support_desk'), t('support_msg'));
    });
  }

  // Wire Dropdowns
  const notifBtn = document.getElementById('notif-toggle-btn');
  const notifMenu = document.getElementById('notif-dropdown');
  const userBtn = document.getElementById('user-menu-btn');
  const userMenu = document.getElementById('user-dropdown');

  if (notifBtn && notifMenu) {
    notifBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      userMenu?.classList.remove('open');
      notifMenu.classList.toggle('open');
    });
  }
  if (userBtn && userMenu) {
    userBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      notifMenu?.classList.remove('open');
      userMenu.classList.toggle('open');
    });
  }

  // Global Quick Search
  const searchInput = document.getElementById('global-search-input');
  const searchPopover = document.getElementById('global-search-popover');
  if (searchInput && searchPopover) {
    const searchable = menu.filter(m => !m.sectionKey).map(m => ({ title: t(m.labelKey), href: m.href }));
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      if (!q) {
        searchPopover.classList.remove('open');
        return;
      }
      const matches = searchable.filter(s => s.title.toLowerCase().includes(q));
      searchPopover.innerHTML = matches.length
        ? matches.map(m => `<a href="${m.href}" class="search-result-item"><span>${m.title}</span></a>`).join('')
        : `<div class="text-xs text-muted" style="padding:10px;">${t('no_matches')}</div>`;
      searchPopover.classList.add('open');
    });
  }

  document.addEventListener('click', () => {
    notifMenu?.classList.remove('open');
    userMenu?.classList.remove('open');
    searchPopover?.classList.remove('open');
  });

  window.PortalUI.refreshIcons();
}

window.PortalNav = {
  initNavigation
};
