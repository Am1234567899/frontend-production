import { useParams } from 'react-router-dom';
import Card from '../components/common/Card';

const ModulePage = () => {
  const { module_slug } = useParams();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 capitalize">
          {module_slug?.replace(/-/g, ' ')}
        </h1>
      </div>

      <Card className='p-5 flex items-center justify-center'>
        <p className="text-gray-500 dark:text-gray-400">
          {module_slug?.replace(/-/g, ' ')}  page is under development.
        </p>
      </Card>
    </div>
  );
};

export default ModulePage;
