// Search Functionality
(function() {
  'use strict';

  document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.querySelector('.search-input');
    const searchButton = document.querySelector('.search-button');
    
    if (!searchInput || !searchButton) return;

    // Get base URL
    const baseElement = document.querySelector('base');
    const baseUrl = baseElement ? baseElement.href : '/SuperMarket-book/';
    
    // Search data (in production, this would be generated from the book content)
    const searchData = [
      { title: 'まえがき', url: 'introduction/', content: '店長ノートの読み方と簿記から学ぶ順番' },
      { title: '第1章 ゲームで学ぶ経営の基本', url: 'chapters/chapter01', content: '経営の基本と店長ノートの開店資金' },
      { title: '第2章 店舗設計と顧客導線', url: 'chapters/chapter02', content: '店舗レイアウト、棚の配置と歩数' },
      { title: '第3章 仕入れと在庫の科学', url: 'chapters/chapter03', content: '仕入れ、在庫と棚卸し、需要予測' },
      { title: '第4章 価格戦略の考え方', url: 'chapters/chapter04', content: '値下げ、売上、粗利と損益分岐点' },
      { title: '第5章 顧客満足度の管理', url: 'chapters/chapter05', content: 'レジの混雑と応援の費用、顧客満足度' },
      { title: '第6章 成長戦略と投資判断', url: 'chapters/chapter06', content: '設備投資の判断と減価償却' },
      { title: '第7章 お金の流れを理解する', url: 'chapters/chapter07', content: '簿記、仕訳、試算表、財務三表、キャッシュフロー、資金繰り、税務と監査' },
      { title: '第8章 データで経営を改善する', url: 'chapters/chapter08', content: '追加発注と資金繰り、KPI管理、PDCA' },
      { title: '第9章 現実世界のビジネスへ', url: 'chapters/chapter09', content: '経理、店長、税理士、公認会計士と監査の仕事' },
      { title: '付録A 計算式一覧', url: 'appendices/appendix-a', content: '売上原価、利益率と店長ノートの検算' },
      { title: '付録B 用語集', url: 'appendices/appendix-b', content: '会計・経営用語の解説' },
      { title: '付録C 参考資料', url: 'appendices/appendix-c', content: '参考図書、ゲーム、体験教材と観察メモ' }
    ];

    // Create search results container
    const searchResultsContainer = document.createElement('div');
    searchResultsContainer.className = 'search-results';
    searchResultsContainer.style.display = 'none';
    searchInput.parentElement.appendChild(searchResultsContainer);

    // Search function
    function performSearch(query) {
      if (!query || query.length < 2) {
        searchResultsContainer.style.display = 'none';
        return;
      }

      const results = searchData.filter(item => {
        const searchText = (item.title + ' ' + item.content).toLowerCase();
        return searchText.includes(query.toLowerCase());
      });

      displayResults(results, query);
    }

    // Display search results
    function displayResults(results, query) {
      if (results.length === 0) {
        searchResultsContainer.innerHTML = '<div class="no-results">検索結果が見つかりませんでした</div>';
      } else {
        const resultsHTML = results.map(item => {
          const fullUrl = baseUrl + item.url;
          return `
            <a href="${fullUrl}" class="search-result-item">
              <div class="search-result-title">${highlightText(item.title, query)}</div>
              <div class="search-result-content">${highlightText(item.content, query)}</div>
            </a>
          `;
        }).join('');
        
        searchResultsContainer.innerHTML = resultsHTML;
      }
      
      searchResultsContainer.style.display = 'block';
    }

    // Highlight search query in results
    function highlightText(text, query) {
      const regex = new RegExp(`(${query})`, 'gi');
      return text.replace(regex, '<mark>$1</mark>');
    }

    // Event listeners
    searchInput.addEventListener('input', function() {
      const query = this.value.trim();
      performSearch(query);
    });

    searchButton.addEventListener('click', function(e) {
      e.preventDefault();
      const query = searchInput.value.trim();
      performSearch(query);
    });

    // Close search results when clicking outside
    document.addEventListener('click', function(e) {
      if (!searchInput.parentElement.contains(e.target)) {
        searchResultsContainer.style.display = 'none';
      }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
      // Ctrl/Cmd + K to focus search
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
      }
      
      // ESC to close search results
      if (e.key === 'Escape' && searchResultsContainer.style.display === 'block') {
        searchResultsContainer.style.display = 'none';
        searchInput.blur();
      }
    });
  });
})();