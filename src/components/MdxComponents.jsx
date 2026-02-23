export const components = {
  h1: (props) => (
    <h1 {...props} className="text-3xl font-bold mt-8 mb-4 text-slate-900 dark:text-white" />
  ),
  h2: (props) => (
    <h2 {...props} className="text-2xl font-semibold mt-6 mb-3 text-slate-800 dark:text-slate-100" />
  ),
  p: (props) => (
    <p {...props} className="leading-7 mb-4 text-slate-600 dark:text-slate-400" />
  ),
  Callout: ({ children, type = 'info' }) => {
    const styles = {
      info: 'bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-900/30 dark:border-blue-800 dark:text-blue-300',
      warning: 'bg-yellow-50 border-yellow-200 text-yellow-800 dark:bg-yellow-900/30 dark:border-yellow-800 dark:text-yellow-300',
      error: 'bg-red-50 border-red-200 text-red-800 dark:bg-red-900/30 dark:border-red-800 dark:text-red-300',
      success: 'bg-green-50 border-green-200 text-green-800 dark:bg-green-900/30 dark:border-green-800 dark:text-green-300',
    };
    return (
      <div className={`p-4 my-6 border-l-4 rounded-r-lg ${styles[type]}`}>
        {children}
      </div>
    );
  },
  Button: ({ children, href }) => (
    <a
      href={href}
      className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-primary rounded-lg hover:bg-primary/90 transition-all active:scale-95 shadow-lg"
    >
      {children}
    </a>
  ),
  Grid: ({ children }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
      {children}
    </div>
  ),
};
