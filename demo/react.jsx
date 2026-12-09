import React, { Component, useState, useEffect, useCallback, useMemo, useRef, useContext, createContext, Suspense, lazy, Fragment, memo } from 'react';
import { connect, useSelector, useDispatch } from 'react-redux';

// Context API example
const ThemeContext = createContext({ theme: 'dark' });

// Custom hook
const useTheme = () => useContext(ThemeContext);

// React.memo for component memoization
const Header = memo(({ title }) => {
  const { theme } = useTheme();
  const [isExpanded, setIsExpanded] = useState(false);
  
  // useCallback example
  const toggleExpanded = useCallback(() => {
    setIsExpanded(prev => !prev);
  }, []);
  
  return (
    <header className={`container ${theme}`}>
      <h1>{title}</h1>
      <button onClick={toggleExpanded}>
        {isExpanded ? 'Collapse' : 'Expand'}
      </button>
      {isExpanded && <nav>Menu Items</nav>}
    </header>
  );
});

// Error Boundary
class ErrorBoundary extends Component {
  state = { hasError: false };
  
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  
  componentDidCatch(error, errorInfo) {
    console.error(error, errorInfo);
  }
  
  render() {
    if (this.state.hasError) {
      return <div>Something went wrong.</div>;
    }
    return this.props.children;
  }
}

// Lazy-loaded component
const LazyChart = lazy(() => import('./Chart'));

// Class component with lifecycle methods
class Home extends Component {
  state = {
    showNav: true,
    data: null
  };
  
  componentDidMount() {
    // Fetch data
    fetch('/api/data')
      .then(res => res.json())
      .then(data => this.setState({ data }));
  }
  
  componentDidUpdate(prevProps) {
    if (prevProps.id !== this.props.id) {
      // Handle prop changes
    }
  }
  
  render() {
    const { menus, ...opts } = this.props;
    const { data } = this.state;

    return (
      <ThemeContext.Provider value={{ theme: 'light' }}>
        <ErrorBoundary>
          <Fragment>
            <Header {...opts} title="Dashboard" menus={menus} />
            <main>
              {data && <div>Data loaded: {data.length} items</div>}
              <Suspense fallback={<div>Loading chart...</div>}>
                <LazyChart data={data} />
              </Suspense>
            </main>
          </Fragment>
        </ErrorBoundary>
      </ThemeContext.Provider>
    );
  }
}

const mapStateToProps = ({ menus, user }) => ({
  menus,
  user,
});

// Modern functional component with hooks
const Dashboard = () => {
  // useState hook
  const [isLoading, setIsLoading] = useState(false);
  const [filter, setFilter] = useState('all');
  
  // useRef hook
  const inputRef = useRef(null);
  
  // useSelector and useDispatch hooks for Redux
  const user = useSelector(state => state.user);
  const dispatch = useDispatch();
  
  // useEffect hook with dependencies and cleanup
  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    
    fetch(`/api/data?filter=${filter}`, { signal: controller.signal })
      .then(res => res.json())
      .then(data => {
        dispatch({ type: 'SET_DATA', payload: data });
        setIsLoading(false);
      });
      
    return () => controller.abort();
  }, [filter, dispatch]);
  
  // useMemo hook
  const filteredItems = useMemo(() => {
    return user.items?.filter(item => {
      return filter === 'all' || item.category === filter;
    });
  }, [user.items, filter]);
  
  return (
    <section className="dashboard">
      <div className="filters">
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter('recent')}>Recent</button>
        <input ref={inputRef} placeholder="Search..." />
      </div>
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {filteredItems?.map(item => (
            <li key={item.id}>{item.name}</li>
          ))}
        </ul>
      )}
    </section>
  );
};

export const ConnectedHome = connect(mapStateToProps)(Home);
export default Dashboard;
