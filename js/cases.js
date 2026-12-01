// Vanilla JavaScript (ES6+) for Cases Directory Filtering & Sorting (/cases/)
document.addEventListener('DOMContentLoaded', () => {
  const casesGrid = document.getElementById('cases-directory-grid');
  const filterChips = document.querySelectorAll('.filter-chip[data-filter]');
  const sortDropdown = document.getElementById('cases-sort-dropdown');
  const sortToggleBtn = document.getElementById('cases-sort-toggle');
  const sortLabel = document.getElementById('cases-sort-label');
  const sortMenu = document.getElementById('cases-sort-menu');
  const sortOptions = document.querySelectorAll('.sort-option[data-sort]');

  if (!casesGrid) return;

  const caseCards = Array.from(casesGrid.querySelectorAll('.directory-case-card'));

  /* ==========================================================================
     1. Category Tag Filtering
     ========================================================================== */
  const applyFilter = (selectedFilter) => {
    filterChips.forEach((chip) => {
      const isMatch = chip.dataset.filter === selectedFilter;
      chip.classList.toggle('is-active', isMatch);
      chip.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });

    caseCards.forEach((card) => {
      if (selectedFilter === 'all') {
        card.hidden = false;
        return;
      }

      const rawTags = card.dataset.tags || '';
      const cardTags = rawTags.split(',').map((tag) => tag.trim().toLowerCase());
      const matchesTag = cardTags.includes(selectedFilter.toLowerCase());
      card.hidden = !matchesTag;
    });
  };

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      applyFilter(chip.dataset.filter);
    });
  });

  /* ==========================================================================
     2. Custom Sort Dropdown & Dynamic DOM Re-ordering
     ========================================================================== */
  if (sortDropdown && sortToggleBtn && sortMenu) {
    const sortChevron = sortToggleBtn.querySelector('.sort-chevron');

    const setDropdownOpen = (isOpen) => {
      sortToggleBtn.setAttribute('aria-expanded', String(isOpen));
      sortMenu.hidden = !isOpen;
      if (sortChevron) {
        sortChevron.textContent = isOpen ? 'expand_less' : 'expand_more';
      }
    };

    const applySort = (sortOrder) => {
      const sortedCards = [...caseCards].sort((cardA, cardB) => {
        const dateA = cardA.dataset.date || '';
        const dateB = cardB.dataset.date || '';
        return sortOrder === 'oldest'
          ? dateA.localeCompare(dateB)
          : dateB.localeCompare(dateA);
      });

      sortedCards.forEach((card) => {
        casesGrid.appendChild(card);
      });
    };

    sortToggleBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      const isExpanded = sortToggleBtn.getAttribute('aria-expanded') === 'true';
      setDropdownOpen(!isExpanded);
    });

    sortOptions.forEach((option) => {
      const selectOption = () => {
        const chosenSort = option.dataset.sort;
        if (sortLabel) {
          sortLabel.textContent = option.textContent.trim();
        }

        sortOptions.forEach((opt) => {
          const isSelected = opt === option;
          opt.classList.toggle('is-selected', isSelected);
          opt.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        });

        applySort(chosenSort);
        setDropdownOpen(false);
        sortToggleBtn.focus();
      };

      option.addEventListener('click', selectOption);

      option.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          selectOption();
        }
      });
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (event) => {
      if (!sortDropdown.contains(event.target)) {
        setDropdownOpen(false);
      }
    });

    // Close dropdown on Escape key
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && sortToggleBtn.getAttribute('aria-expanded') === 'true') {
        setDropdownOpen(false);
        sortToggleBtn.focus();
      }
    });
  }
});
