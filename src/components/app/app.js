import React, {Component} from 'react';
import './app.css';
import AppInfo from "../app-info/app-info";
import SearchPanel from "../search-panel/search-panel";
import AppFilter from "../app-filter/app-filter";
import EmployersList from "../employers-list/employers-list";
import EmployersAddForm from "../employers-add-from/employers-add-form";

const STORAGE_KEY = 'employees_data';
const THEME_KEY = 'app_theme';

const defaultData = [
    {name: "John C.", salary: 800, increase: false, id: 1, rise: true},
    {name: "Alex M.", salary: 200, increase: false, id: 2, rise: false},
    {name: "Yurii L.", salary: 5000, increase: true, id: 3, rise: false},
    {name: "Tomm H.", salary: 15000, increase: true, id: 4, rise: false},
];

class App extends Component {

    constructor(props) {
        super(props);
        const saved = localStorage.getItem(STORAGE_KEY);
        const data = saved ? JSON.parse(saved) : defaultData;
        const theme = localStorage.getItem(THEME_KEY) || 'dark';
        this.state = {
            data,
            term: '',
            filter: 'all',
            sort: 'none',
            theme,
            undoItem: null,
        };
        this.maxId = data.reduce((max, item) => Math.max(max, item.id), 0) + 1;
        this.undoTimeout = null;
    }

    componentDidMount() {
        document.body.dataset.theme = this.state.theme;
    }

    componentDidUpdate(prevProps, prevState) {
        if (prevState.data !== this.state.data) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state.data));
        }
        if (prevState.theme !== this.state.theme) {
            localStorage.setItem(THEME_KEY, this.state.theme);
            document.body.dataset.theme = this.state.theme;
        }
    }

    componentWillUnmount() {
        if (this.undoTimeout) clearTimeout(this.undoTimeout);
    }

    deleteItem = (id) => {
        const deletedItem = this.state.data.find(item => item.id === id);
        if (!deletedItem) return;

        if (this.undoTimeout) {
            clearTimeout(this.undoTimeout);
        }

        this.setState(({data}) => ({
            data: data.filter(item => item.id !== id),
            undoItem: deletedItem,
        }));

        this.undoTimeout = setTimeout(() => {
            this.setState({undoItem: null});
            this.undoTimeout = null;
        }, 4000);
    }

    undoDelete = () => {
        if (!this.state.undoItem) return;
        if (this.undoTimeout) {
            clearTimeout(this.undoTimeout);
            this.undoTimeout = null;
        }
        this.setState(({data, undoItem}) => ({
            data: [...data, undoItem],
            undoItem: null,
        }));
    }

    dismissUndo = () => {
        if (this.undoTimeout) {
            clearTimeout(this.undoTimeout);
            this.undoTimeout = null;
        }
        this.setState({undoItem: null});
    }

    addItem = (name, salary) => {
        const newItem = {
            name,
            salary,
            increase: false,
            id: this.maxId++,
            rise: false
        }
        this.setState(({data}) => ({
            data: [...data, newItem]
        }));
    }

    onToggleProp = (id, prop) => {
        this.setState(({data}) => ({
            data: data.map(item => {
                if (item.id === id) {
                    return {...item, [prop]: !item[prop]}
                }
                return item;
            })
        }))
    }

    onSalaryChange = (id, newSalary) => {
        this.setState(({data}) => ({
            data: data.map(item => {
                if (item.id === id) {
                    return {...item, salary: newSalary}
                }
                return item;
            })
        }))
    }

    onNameChange = (id, newName) => {
        this.setState(({data}) => ({
            data: data.map(item => {
                if (item.id === id) {
                    return {...item, name: newName}
                }
                return item;
            })
        }))
    }

    searchEmp = (items, term) => {
        if (term.length === 0) return items;
        return items.filter(item =>
            item.name.toLowerCase().includes(term.toLowerCase())
        );
    }

    onUpdateSearch = (term) => {
        this.setState({term});
    }

    filterPost = (items, filter) => {
        switch (filter) {
            case "rise":
                return items.filter(item => item.rise)
            case "moreThen1000":
                return items.filter(item => item.salary > 1000)
            default:
                return items;
        }
    }

    onFilterSelect = (filter) => {
        this.setState({filter});
    }

    sortData = (items, sort) => {
        switch (sort) {
            case "name":
                return [...items].sort((a, b) => a.name.localeCompare(b.name));
            case "salaryDesc":
                return [...items].sort((a, b) => b.salary - a.salary);
            default:
                return items;
        }
    }

    onSortSelect = (sort) => {
        this.setState({sort});
    }

    toggleTheme = () => {
        this.setState(({theme}) => ({
            theme: theme === 'dark' ? 'light' : 'dark'
        }));
    }

    exportJSON = () => {
        const blob = new Blob([JSON.stringify(this.state.data, null, 2)], {type: 'application/json'});
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'employees.json';
        a.click();
        URL.revokeObjectURL(url);
    }

    exportCSV = () => {
        const header = 'Name,Salary,Increase,Rise\n';
        const rows = this.state.data.map(d =>
            `"${d.name}",${d.salary},${d.increase},${d.rise}`
        ).join('\n');
        const blob = new Blob([header + rows], {type: 'text/csv'});
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'employees.csv';
        a.click();
        URL.revokeObjectURL(url);
    }

    importJSON = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const imported = JSON.parse(event.target.result);
                if (Array.isArray(imported)) {
                    const withIds = imported.map((item, i) => ({
                        name: item.name || 'Unknown',
                        salary: Number(item.salary) || 0,
                        increase: !!item.increase,
                        rise: !!item.rise,
                        id: this.maxId++,
                    }));
                    this.setState(({data}) => ({
                        data: [...data, ...withIds]
                    }));
                }
            } catch (err) {
                alert('Invalid JSON file');
            }
        };
        reader.readAsText(file);
        e.target.value = '';
    }

    render() {
        const {data, term, filter, sort, theme, undoItem} = this.state;
        const employees = data.length;
        const increased = data.filter(item => item.increase).length;
        const totalSalary = data.reduce((sum, item) => sum + item.salary, 0);
        const visibleData = this.sortData(this.filterPost(this.searchEmp(data, term), filter), sort);

        return (
            <div className="app">
                <div className="app-header">
                    <button
                        className="theme-toggle"
                        onClick={this.toggleTheme}
                        title={theme === 'dark' ? 'Switch to light' : 'Switch to dark'}
                    >
                        <i className={theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon'}></i>
                    </button>
                </div>

                <AppInfo
                    employees={employees}
                    increased={increased}
                    totalSalary={totalSalary}
                />

                <div className="search-panel">
                    <SearchPanel onUpdateSearch={this.onUpdateSearch}/>
                    <AppFilter
                        filter={filter}
                        onFilterSelect={this.onFilterSelect}
                        sort={sort}
                        onSortSelect={this.onSortSelect}
                    />
                </div>

                <EmployersList
                    data={visibleData}
                    onDelete={this.deleteItem}
                    onToggleProp={this.onToggleProp}
                    onSalaryChange={this.onSalaryChange}
                    onNameChange={this.onNameChange}
                />

                <EmployersAddForm onAdd={this.addItem}/>

                <div className="data-actions">
                    <button className="btn btn-outline-light btn-sm" onClick={this.exportJSON}>
                        <i className="fas fa-download"></i> Export JSON
                    </button>
                    <button className="btn btn-outline-light btn-sm" onClick={this.exportCSV}>
                        <i className="fas fa-file-csv"></i> Export CSV
                    </button>
                    <label className="btn btn-outline-light btn-sm import-btn">
                        <i className="fas fa-upload"></i> Import JSON
                        <input type="file" accept=".json" onChange={this.importJSON} hidden/>
                    </label>
                </div>

                {undoItem && (
                    <div className="undo-toast">
                        <span>Deleted <strong>{undoItem.name}</strong></span>
                        <button className="undo-btn" onClick={this.undoDelete}>Undo</button>
                        <button className="dismiss-btn" onClick={this.dismissUndo}>
                            <i className="fas fa-times"></i>
                        </button>
                    </div>
                )}
            </div>
        );
    }
}

export default App;
