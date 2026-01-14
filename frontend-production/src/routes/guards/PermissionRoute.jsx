import { useSelector } from 'react-redux';

const PermissionDenied = () => (
  <div className="flex flex-col items-center justify-center min-h-[50vh]">
    <div className="text-6xl mb-4">🔒</div>
    <h1 className="text-2xl font-bold text-gray-800 mb-2">Permission Denied</h1>
    <p className="text-gray-600">You don't have permission to access this resource.</p>
  </div>
);

const PermissionRoute = ({
  moduleSlug,
  permission,
  permissions,
  children,
  fallback,
}) => {
  const user = useSelector((state) => state.auth.user);

  const hasPermission = () => {
    // If no user, deny access
    if (!user) return false;

    // If no permission requirements, allow access
    if (!moduleSlug && !permission && !permissions) return true;

    const userPermissions = user.permissions || [];

    // Check moduleSlug permission (view_moduleslug)
    if (moduleSlug) {
      return userPermissions.includes(`view_${moduleSlug}`);
    }

    // Check single permission
    if (permission) {
      return userPermissions.includes(permission);
    }

    // Check multiple permissions (all must be present)
    if (permissions && Array.isArray(permissions)) {
      return permissions.every((p) => userPermissions.includes(p));
    }

    return true;
  };

  if (!hasPermission()) {
    return fallback || <PermissionDenied />;
  }

  return children;
};

export default PermissionRoute;
