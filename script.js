document.addEventListener('DOMContentLoaded', function () {
    const exchangeData = document.getElementById('exchange-data');
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const totalCurrencies = document.getElementById('total-currencies');
    const strongestCurrency = document.getElementById('strongest-currency');
    const weakestCurrency = document.getElementById('weakest-currency');
    const lastUpdated = document.getElementById('last-updated');
    const updateTime = document.getElementById('update-time');

    let allRates = [];
    let currentFilter = 'all';
    let currentSort = 'code';
    let sortDirection = 'asc';

    // Currency data with flags and full names
    const currencyData = {
        USD: { name: "US Dollar", flag: "us" },
        EUR: { name: "Euro", flag: "🇪🇺" },
        GBP: { name: "British Pound", flag: "🇬🇧" },
        JPY: { name: "Japanese Yen", flag: "🇯🇵" },
        CHF: { name: "Swiss Franc", flag: "🇨🇭" },
        CAD: { name: "Canadian Dollar", flag: "🇨🇦" },
        AUD: { name: "Australian Dollar", flag: "🇦🇺" },
        CNY: { name: "Chinese Yuan", flag: "🇨🇳" },
        INR: { name: "Indian Rupee", flag: "🇮🇳" },
        BRL: { name: "Brazilian Real", flag: "🇧🇷" },
        RUB: { name: "Russian Ruble", flag: "🇷🇺" },
        MXN: { name: "Mexican Peso", flag: "🇲🇽" },
        ZAR: { name: "South African Rand", flag: "🇿🇦" },
        NGN: { name: "Nigerian Naira", flag: "🇳🇬" },
        EGP: { name: "Egyptian Pound", flag: "🇪🇬" },
        KES: { name: "Kenyan Shilling", flag: "🇰🇪" },
        GHS: { name: "Ghanaian Cedi", flag: "🇬🇭" },
        AED: { name: "UAE Dirham", flag: "🇦🇪" },
        SAR: { name: "Saudi Riyal", flag: "🇸🇦" },
        // Add more currencies as needed
    };

    // Major currencies to filter
    const majorCurrencies = ['USD', 'EUR', 'GBP', 'JPY', 'CHF', 'CAD', 'AUD', 'CNY'];

    // African currencies to filter
    const africanCurrencies = ['ZAR', 'NGN', 'EGP', 'KES', 'GHS', 'MAD', 'TZS', 'UGX', 'XOF', 'XAF'];

    // Fetch data from Exchange Rates API
    async function fetchData() {
        try {
            const response = await fetch('https://open.er-api.com/v6/latest/ZAR');

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            // Convert rates object to array
            allRates = Object.entries(data.rates).map(([code, rate]) => ({
                code,
                rate,
                name: currencyData[code]?.name || code,
                flag: currencyData[code]?.flag || '🌐'
            }));

            // Update stats
            totalCurrencies.textContent = allRates.length;

            // Find strongest and weakest currencies
            const sortedByStrength = [...allRates].sort((a, b) => b.rate - a.rate);
            strongestCurrency.textContent = `${sortedByStrength[0].code} (${sortedByStrength[0].rate.toFixed(4)})`;
            weakestCurrency.textContent = `${sortedByStrength[sortedByStrength.length - 1].code} (${sortedByStrength[sortedByStrength.length - 1].rate.toFixed(4)})`;

            // Update last updated time
            const updateDate = new Date(data.time_last_update_unix * 1000);
            lastUpdated.textContent = updateDate.toLocaleTimeString();
            updateTime.textContent = updateDate.toLocaleString();

            // Render data
            renderData(allRates);

        } catch (error) {
            console.error('Error fetching data:', error);
            exchangeData.innerHTML = `
                        <tr>
                            <td colspan="3" class="error">
                                Failed to load exchange rates. Please try again later.
                                <p>${error.message}</p>
                            </td>
                        </tr>
                    `;
        }
    }

    // Render data in the table
    function renderData(data) {
        if (!data || data.length === 0) {
            exchangeData.innerHTML = `
                        <tr>
                            <td colspan="3" class="error">No data found.</td>
                        </tr>
                    `;
            return;
        }

        // Sort data
        data.sort((a, b) => {
            let valueA, valueB;

            switch (currentSort) {
                case 'code':
                    valueA = a.code;
                    valueB = b.code;
                    break;
                case 'name':
                    valueA = a.name;
                    valueB = b.name;
                    break;
                case 'rate':
                default:
                    valueA = a.rate;
                    valueB = b.rate;
                    break;
            }

            if (sortDirection === 'asc') {
                return valueA > valueB ? 1 : -1;
            } else {
                return valueA < valueB ? 1 : -1;
            }
        });

        // Apply filter
        let filteredData = data;
        if (currentFilter === 'major') {
            filteredData = data.filter(item => majorCurrencies.includes(item.code));
        } else if (currentFilter === 'african') {
            filteredData = data.filter(item => africanCurrencies.includes(item.code));
        }

        // Apply search filter
        const searchTerm = searchInput.value.toLowerCase();
        if (searchTerm) {
            filteredData = filteredData.filter(item =>
                item.code.toLowerCase().includes(searchTerm) ||
                item.name.toLowerCase().includes(searchTerm)
            );
        }

        // Render table rows
        exchangeData.innerHTML = filteredData.map(item => {
            return `
                        <tr>
                            <td>
                                <span class="currency-flag">${item.flag}</span>
                                <span class="currency-code">${item.code}</span>
                            </td>
                            <td class="currency-name">${item.name}</td>
                            <td class="exchange-rate">${item.rate.toFixed(4)}</td>
                        </tr>
                    `;
        }).join('');
    }

    // Event listeners for filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.dataset.filter;
            renderData(allRates);
        });
    });

    // Event listener for search
    searchBtn.addEventListener('click', () => renderData(allRates));
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            renderData(allRates);
        }
    });

    // Event listener for sorting
    document.querySelectorAll('th[data-sort]').forEach(th => {
        th.addEventListener('click', function () {
            const newSort = this.dataset.sort;

            // If clicking the same column, toggle direction
            if (currentSort === newSort) {
                sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
            } else {
                currentSort = newSort;
                sortDirection = 'asc';
            }

            // Update sort indicators
            document.querySelectorAll('th').forEach(header => {
                header.innerHTML = header.innerHTML.replace(' ▲', '').replace(' ▼', '');
                if (header.dataset.sort === currentSort) {
                    header.innerHTML += sortDirection === 'asc' ? ' <i class="fas fa-arrow-up"></i>' : ' <i class="fas fa-arrow-down"></i>';
                }
            });

            renderData(allRates);
        });
    });

    // Initial data fetch
    fetchData();

    // Refresh data every 5 minutes
    setInterval(fetchData, 300000);
});