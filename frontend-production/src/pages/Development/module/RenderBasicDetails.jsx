import { Layers, Box, Globe, Hash, Eye, Menu, Layout, Database } from 'lucide-react';
import Input from '../../../components/forms/Input';
import Textarea from '../../../components/forms/Textarea';
import { DropdownSelect } from '../../../features/dropdown';
import { useGetServicesQuery } from '../api/developmentApi';
import OneToManyWithoutFormik from '../../../components/common/OneToManyWithoutFormik';
import { EndPointFieldConfig } from '../utils/constants';
import MainCard from '../../../components/common/Card/MainCard';


const RenderBasicDetails = ({ values, errors, handleChange, handleBlur, setFieldValue }) => {
  console.log("values=============>", values)
  // Fetch all services for dropdown
  const { data: servicesData, isLoading: isLoadingServices } = useGetServicesQuery({});
  return (
    <div className="space-y-6">
      <MainCard className="w-full p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
          Basic Details
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Service */}
        <DropdownSelect
          label="Service"
          // icon={Layers}
          name="service"
          value={values.service}
          onChange={(value) => setFieldValue('service', value)}
          onBlur={handleBlur}
          options={
            isLoadingServices
              ? [{ value: '', label: 'Loading services...' }]
              : [
                { value: '', label: 'Select a service' },
                ...(servicesData?.results || []).map((service) => ({
                  value: service.service_slug,
                  label: service.service_name,
                })),
              ]
          }
          error={errors?.service}
          placeholder="Search services"
          searchable={true}
          required
          disabled={isLoadingServices}

        />

        {/* Module Name */}
        <Input
          label="Module Name"
          name="module_name"
          value={values.module_name}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Enter module name"
          error={errors?.module_name}
          required
        />

        {/* Module Code */}
        <Input
          label="Module Code"
          name="module_code"
          value={values.module_code}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="e.g., MODULE_CODE"
          error={errors?.module_code}
          required
        />

        {/* Module Slug */}
        <Input
          label="Module Slug"
          name="module_slug"
          value={values.module_slug}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="e.g., module-slug"
          error={errors?.module_slug}
          required
        />

        {/* Primary Model Name */}
        <Input
          label="Primary Model Name"
          name="primary_model_name"
          value={values.primary_model_name}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="e.g., ModelName"
          error={errors?.primary_model_name}
          required
        />

        {/* Module Type */}
        <DropdownSelect
          label="Module Type"
          icon={Box}
          name="module_type"
          value={values.module_type}
          onChange={(value) => setFieldValue('module_type', value)}
          onBlur={handleBlur}
          options={[
            { value: 'master', label: 'Master' },
            { value: 'transaction', label: 'Transaction' },
          ]}
          error={errors?.module_type}
          placeholder="Select module type"
          searchable={false}
          required
        />

        {/* Module Mode */}
        <DropdownSelect
          label="Module Mode"
          icon={Globe}
          name="module_mode"
          value={values.module_mode}
          onChange={(value) => setFieldValue('module_mode', value)}
          onBlur={handleBlur}
          options={[
            { value: 'internal', label: 'Internal' },
            { value: 'external', label: 'External' },
          ]}
          error={errors?.module_mode}
          placeholder="Select module mode"
          searchable={false}
          required
        />

        {/* Position Index */}
        <DropdownSelect
          label="Position Index"
          icon={Hash}
          name="position_index"
          value={values.position_index}
          onChange={(value) => setFieldValue('position_index', value)}
          onBlur={handleBlur}
          options={Array.from({ length: 31 }, (_, i) => ({
            value: i + 1,
            label: `${i + 1}`,
          }))}
          error={errors?.position_index}
          placeholder="Search or select position"
          searchable={true}
          required
        />

        {/* Display Flag */}
        <DropdownSelect
          label="Display Flag"
          icon={Eye}
          name="display_flag"
          value={values.display_flag}
          onChange={(value) => setFieldValue('display_flag', value)}
          onBlur={handleBlur}
          options={[
            { value: true, label: 'Yes' },
            { value: false, label: 'No' },
          ]}
          error={errors?.display_flag}
          placeholder="Select display option"
          searchable={false}
          required
        />

        {/* Display in Menu */}
        <DropdownSelect
          label="Display in Menu"
          icon={Menu}
          name="disp_in_menu"
          value={values.disp_in_menu}
          onChange={(value) => setFieldValue('disp_in_menu', value)}
          onBlur={handleBlur}
          options={[
            { value: true, label: 'Yes' },
            { value: false, label: 'No' },
          ]}
          error={errors?.disp_in_menu}
          placeholder="Select menu option"
          searchable={false}
          required
        />

        {/* Landing Choice */}
        <DropdownSelect
          label="Landing Choice"
          icon={Layout}
          name="landingChoice"
          value={values.landingChoice}
          onChange={(value) => setFieldValue('landingChoice', value)}
          onBlur={handleBlur}
          options={[
            { value: 'list', label: 'List' },
            { value: 'landing', label: 'Landing' },
          ]}
          error={errors?.landingChoice}
          placeholder="Select landing type"
          searchable={false}
          required
        />

        {/* Is CRUD Module */}
        <DropdownSelect
          label="Is CRUD Module"
          icon={Database}
          name="is_crud_module"
          value={values.is_crud_module}
          onChange={(value) => setFieldValue('is_crud_module', value)}
          onBlur={handleBlur}
          options={[
            { value: true, label: 'Yes' },
            { value: false, label: 'No' },
          ]}
          error={errors?.is_crud_module}
          placeholder="Select CRUD option"
          searchable={false}
        />
        </div>
      </MainCard>

      {/* Endpoints Section */}
      <MainCard className="w-full p-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
          Endpoints
        </h3>
        <OneToManyWithoutFormik
          dataList={values.endpoints?.length > 0 ? values.endpoints : [{ method_names: "", path: "", methods: "" }]}
          moduleFields={EndPointFieldConfig}
          onChange={(updatedEndpoints) => setFieldValue("endpoints", updatedEndpoints)}
        />
      </MainCard>

      {/* Module Description - Full Width */}
      <MainCard className="w-full p-6">
        <Textarea
          label="Module Description"
          name="module_desc"
          value={values.module_desc}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Enter module description"
          error={errors?.module_desc}
          rows={3}
        />
      </MainCard>
    </div>
  );
};

export default RenderBasicDetails;
