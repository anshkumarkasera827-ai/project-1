import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface Category_Key {
  id: UUIDString;
  __typename?: 'Category_Key';
}

export interface CreateCategoryData {
  category_insert: Category_Key;
}

export interface CreateDocumentRequirementData {
  documentRequirement_insert: DocumentRequirement_Key;
}

export interface CreateDocumentRequirementVariables {
  name: string;
  servId: UUIDString;
}

export interface CreateFeeStructureData {
  feeStructure_insert: FeeStructure_Key;
}

export interface CreateFeeStructureVariables {
  amount: number;
  currency: string;
  servId: UUIDString;
}

export interface CreateServiceData {
  service_insert: Service_Key;
}

export interface CreateServiceVariables {
  name: string;
  desc: string;
  catId: UUIDString;
}

export interface DeleteCategoryData {
  category_delete?: Category_Key | null;
}

export interface DeleteCategoryVariables {
  id: UUIDString;
}

export interface DeleteDocumentRequirementData {
  documentRequirement_delete?: DocumentRequirement_Key | null;
}

export interface DeleteDocumentRequirementVariables {
  id: UUIDString;
}

export interface DeleteFeeStructureData {
  feeStructure_delete?: FeeStructure_Key | null;
}

export interface DeleteFeeStructureVariables {
  id: UUIDString;
}

export interface DeleteSavedServiceData {
  userSavedService_delete?: UserSavedService_Key | null;
}

export interface DeleteSavedServiceVariables {
  id: UUIDString;
}

export interface DeleteServiceData {
  service_delete?: Service_Key | null;
}

export interface DeleteServiceVariables {
  id: UUIDString;
}

export interface DocumentRequirement_Key {
  id: UUIDString;
  __typename?: 'DocumentRequirement_Key';
}

export interface FeeStructure_Key {
  id: UUIDString;
  __typename?: 'FeeStructure_Key';
}

export interface GetCategoryData {
  category?: {
    name: string;
    iconUrl?: string | null;
  };
}

export interface GetCategoryVariables {
  id: UUIDString;
}

export interface GetDocumentRequirementData {
  documentRequirement?: {
    name: string;
    isMandatory: boolean;
  };
}

export interface GetDocumentRequirementVariables {
  id: UUIDString;
}

export interface GetFeeStructureData {
  feeStructure?: {
    amount: number;
    currency: string;
  };
}

export interface GetFeeStructureVariables {
  id: UUIDString;
}

export interface GetMySavedServiceData {
  userSavedService?: {
    note?: string | null;
    service: {
      name: string;
    };
  };
}

export interface GetMySavedServiceVariables {
  id: UUIDString;
}

export interface GetServiceData {
  service?: {
    name: string;
    description: string;
  };
}

export interface GetServiceVariables {
  id: UUIDString;
}

export interface ListCategoriesData {
  categories: ({
    name: string;
  })[];
}

export interface ListDocumentRequirementsData {
  documentRequirements: ({
    name: string;
  })[];
}

export interface ListFeeStructuresData {
  feeStructures: ({
    amount: number;
    currency: string;
  })[];
}

export interface ListMySavedServicesData {
  userSavedServices: ({
    note?: string | null;
    service: {
      name: string;
    };
  })[];
}

export interface ListServicesData {
  services: ({
    name: string;
  })[];
}

export interface SaveServiceData {
  userSavedService_insert: UserSavedService_Key;
}

export interface SaveServiceVariables {
  servId: UUIDString;
  note?: string | null;
}

export interface Service_Key {
  id: UUIDString;
  __typename?: 'Service_Key';
}

export interface UpdateCategoryData {
  category_update?: Category_Key | null;
}

export interface UpdateCategoryVariables {
  id: UUIDString;
  name: string;
}

export interface UpdateDocumentRequirementData {
  documentRequirement_update?: DocumentRequirement_Key | null;
}

export interface UpdateDocumentRequirementVariables {
  id: UUIDString;
  isMandatory: boolean;
}

export interface UpdateFeeStructureData {
  feeStructure_update?: FeeStructure_Key | null;
}

export interface UpdateFeeStructureVariables {
  id: UUIDString;
  amount: number;
}

export interface UpdateSavedServiceData {
  userSavedService_update?: UserSavedService_Key | null;
}

export interface UpdateSavedServiceVariables {
  id: UUIDString;
  note?: string | null;
}

export interface UpdateServiceData {
  service_update?: Service_Key | null;
}

export interface UpdateServiceVariables {
  id: UUIDString;
  desc: string;
}

export interface UserSavedService_Key {
  id: UUIDString;
  __typename?: 'UserSavedService_Key';
}

interface CreateCategoryRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateCategoryData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateCategoryData, undefined>;
  operationName: string;
}
export const createCategoryRef: CreateCategoryRef;

export function createCategory(): MutationPromise<CreateCategoryData, undefined>;
export function createCategory(dc: DataConnect): MutationPromise<CreateCategoryData, undefined>;

interface GetCategoryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetCategoryVariables): QueryRef<GetCategoryData, GetCategoryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetCategoryVariables): QueryRef<GetCategoryData, GetCategoryVariables>;
  operationName: string;
}
export const getCategoryRef: GetCategoryRef;

export function getCategory(vars: GetCategoryVariables, options?: ExecuteQueryOptions): QueryPromise<GetCategoryData, GetCategoryVariables>;
export function getCategory(dc: DataConnect, vars: GetCategoryVariables, options?: ExecuteQueryOptions): QueryPromise<GetCategoryData, GetCategoryVariables>;

interface ListCategoriesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListCategoriesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListCategoriesData, undefined>;
  operationName: string;
}
export const listCategoriesRef: ListCategoriesRef;

export function listCategories(options?: ExecuteQueryOptions): QueryPromise<ListCategoriesData, undefined>;
export function listCategories(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListCategoriesData, undefined>;

interface UpdateCategoryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateCategoryVariables): MutationRef<UpdateCategoryData, UpdateCategoryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateCategoryVariables): MutationRef<UpdateCategoryData, UpdateCategoryVariables>;
  operationName: string;
}
export const updateCategoryRef: UpdateCategoryRef;

export function updateCategory(vars: UpdateCategoryVariables): MutationPromise<UpdateCategoryData, UpdateCategoryVariables>;
export function updateCategory(dc: DataConnect, vars: UpdateCategoryVariables): MutationPromise<UpdateCategoryData, UpdateCategoryVariables>;

interface DeleteCategoryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteCategoryVariables): MutationRef<DeleteCategoryData, DeleteCategoryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteCategoryVariables): MutationRef<DeleteCategoryData, DeleteCategoryVariables>;
  operationName: string;
}
export const deleteCategoryRef: DeleteCategoryRef;

export function deleteCategory(vars: DeleteCategoryVariables): MutationPromise<DeleteCategoryData, DeleteCategoryVariables>;
export function deleteCategory(dc: DataConnect, vars: DeleteCategoryVariables): MutationPromise<DeleteCategoryData, DeleteCategoryVariables>;

interface CreateServiceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateServiceVariables): MutationRef<CreateServiceData, CreateServiceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateServiceVariables): MutationRef<CreateServiceData, CreateServiceVariables>;
  operationName: string;
}
export const createServiceRef: CreateServiceRef;

export function createService(vars: CreateServiceVariables): MutationPromise<CreateServiceData, CreateServiceVariables>;
export function createService(dc: DataConnect, vars: CreateServiceVariables): MutationPromise<CreateServiceData, CreateServiceVariables>;

interface GetServiceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetServiceVariables): QueryRef<GetServiceData, GetServiceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetServiceVariables): QueryRef<GetServiceData, GetServiceVariables>;
  operationName: string;
}
export const getServiceRef: GetServiceRef;

export function getService(vars: GetServiceVariables, options?: ExecuteQueryOptions): QueryPromise<GetServiceData, GetServiceVariables>;
export function getService(dc: DataConnect, vars: GetServiceVariables, options?: ExecuteQueryOptions): QueryPromise<GetServiceData, GetServiceVariables>;

interface ListServicesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListServicesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListServicesData, undefined>;
  operationName: string;
}
export const listServicesRef: ListServicesRef;

export function listServices(options?: ExecuteQueryOptions): QueryPromise<ListServicesData, undefined>;
export function listServices(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListServicesData, undefined>;

interface UpdateServiceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateServiceVariables): MutationRef<UpdateServiceData, UpdateServiceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateServiceVariables): MutationRef<UpdateServiceData, UpdateServiceVariables>;
  operationName: string;
}
export const updateServiceRef: UpdateServiceRef;

export function updateService(vars: UpdateServiceVariables): MutationPromise<UpdateServiceData, UpdateServiceVariables>;
export function updateService(dc: DataConnect, vars: UpdateServiceVariables): MutationPromise<UpdateServiceData, UpdateServiceVariables>;

interface DeleteServiceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteServiceVariables): MutationRef<DeleteServiceData, DeleteServiceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteServiceVariables): MutationRef<DeleteServiceData, DeleteServiceVariables>;
  operationName: string;
}
export const deleteServiceRef: DeleteServiceRef;

export function deleteService(vars: DeleteServiceVariables): MutationPromise<DeleteServiceData, DeleteServiceVariables>;
export function deleteService(dc: DataConnect, vars: DeleteServiceVariables): MutationPromise<DeleteServiceData, DeleteServiceVariables>;

interface CreateDocumentRequirementRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateDocumentRequirementVariables): MutationRef<CreateDocumentRequirementData, CreateDocumentRequirementVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateDocumentRequirementVariables): MutationRef<CreateDocumentRequirementData, CreateDocumentRequirementVariables>;
  operationName: string;
}
export const createDocumentRequirementRef: CreateDocumentRequirementRef;

export function createDocumentRequirement(vars: CreateDocumentRequirementVariables): MutationPromise<CreateDocumentRequirementData, CreateDocumentRequirementVariables>;
export function createDocumentRequirement(dc: DataConnect, vars: CreateDocumentRequirementVariables): MutationPromise<CreateDocumentRequirementData, CreateDocumentRequirementVariables>;

interface GetDocumentRequirementRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetDocumentRequirementVariables): QueryRef<GetDocumentRequirementData, GetDocumentRequirementVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetDocumentRequirementVariables): QueryRef<GetDocumentRequirementData, GetDocumentRequirementVariables>;
  operationName: string;
}
export const getDocumentRequirementRef: GetDocumentRequirementRef;

export function getDocumentRequirement(vars: GetDocumentRequirementVariables, options?: ExecuteQueryOptions): QueryPromise<GetDocumentRequirementData, GetDocumentRequirementVariables>;
export function getDocumentRequirement(dc: DataConnect, vars: GetDocumentRequirementVariables, options?: ExecuteQueryOptions): QueryPromise<GetDocumentRequirementData, GetDocumentRequirementVariables>;

interface ListDocumentRequirementsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListDocumentRequirementsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListDocumentRequirementsData, undefined>;
  operationName: string;
}
export const listDocumentRequirementsRef: ListDocumentRequirementsRef;

export function listDocumentRequirements(options?: ExecuteQueryOptions): QueryPromise<ListDocumentRequirementsData, undefined>;
export function listDocumentRequirements(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListDocumentRequirementsData, undefined>;

interface UpdateDocumentRequirementRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateDocumentRequirementVariables): MutationRef<UpdateDocumentRequirementData, UpdateDocumentRequirementVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateDocumentRequirementVariables): MutationRef<UpdateDocumentRequirementData, UpdateDocumentRequirementVariables>;
  operationName: string;
}
export const updateDocumentRequirementRef: UpdateDocumentRequirementRef;

export function updateDocumentRequirement(vars: UpdateDocumentRequirementVariables): MutationPromise<UpdateDocumentRequirementData, UpdateDocumentRequirementVariables>;
export function updateDocumentRequirement(dc: DataConnect, vars: UpdateDocumentRequirementVariables): MutationPromise<UpdateDocumentRequirementData, UpdateDocumentRequirementVariables>;

interface DeleteDocumentRequirementRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteDocumentRequirementVariables): MutationRef<DeleteDocumentRequirementData, DeleteDocumentRequirementVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteDocumentRequirementVariables): MutationRef<DeleteDocumentRequirementData, DeleteDocumentRequirementVariables>;
  operationName: string;
}
export const deleteDocumentRequirementRef: DeleteDocumentRequirementRef;

export function deleteDocumentRequirement(vars: DeleteDocumentRequirementVariables): MutationPromise<DeleteDocumentRequirementData, DeleteDocumentRequirementVariables>;
export function deleteDocumentRequirement(dc: DataConnect, vars: DeleteDocumentRequirementVariables): MutationPromise<DeleteDocumentRequirementData, DeleteDocumentRequirementVariables>;

interface CreateFeeStructureRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateFeeStructureVariables): MutationRef<CreateFeeStructureData, CreateFeeStructureVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateFeeStructureVariables): MutationRef<CreateFeeStructureData, CreateFeeStructureVariables>;
  operationName: string;
}
export const createFeeStructureRef: CreateFeeStructureRef;

export function createFeeStructure(vars: CreateFeeStructureVariables): MutationPromise<CreateFeeStructureData, CreateFeeStructureVariables>;
export function createFeeStructure(dc: DataConnect, vars: CreateFeeStructureVariables): MutationPromise<CreateFeeStructureData, CreateFeeStructureVariables>;

interface GetFeeStructureRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetFeeStructureVariables): QueryRef<GetFeeStructureData, GetFeeStructureVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetFeeStructureVariables): QueryRef<GetFeeStructureData, GetFeeStructureVariables>;
  operationName: string;
}
export const getFeeStructureRef: GetFeeStructureRef;

export function getFeeStructure(vars: GetFeeStructureVariables, options?: ExecuteQueryOptions): QueryPromise<GetFeeStructureData, GetFeeStructureVariables>;
export function getFeeStructure(dc: DataConnect, vars: GetFeeStructureVariables, options?: ExecuteQueryOptions): QueryPromise<GetFeeStructureData, GetFeeStructureVariables>;

interface ListFeeStructuresRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListFeeStructuresData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListFeeStructuresData, undefined>;
  operationName: string;
}
export const listFeeStructuresRef: ListFeeStructuresRef;

export function listFeeStructures(options?: ExecuteQueryOptions): QueryPromise<ListFeeStructuresData, undefined>;
export function listFeeStructures(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListFeeStructuresData, undefined>;

interface UpdateFeeStructureRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateFeeStructureVariables): MutationRef<UpdateFeeStructureData, UpdateFeeStructureVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateFeeStructureVariables): MutationRef<UpdateFeeStructureData, UpdateFeeStructureVariables>;
  operationName: string;
}
export const updateFeeStructureRef: UpdateFeeStructureRef;

export function updateFeeStructure(vars: UpdateFeeStructureVariables): MutationPromise<UpdateFeeStructureData, UpdateFeeStructureVariables>;
export function updateFeeStructure(dc: DataConnect, vars: UpdateFeeStructureVariables): MutationPromise<UpdateFeeStructureData, UpdateFeeStructureVariables>;

interface DeleteFeeStructureRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteFeeStructureVariables): MutationRef<DeleteFeeStructureData, DeleteFeeStructureVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteFeeStructureVariables): MutationRef<DeleteFeeStructureData, DeleteFeeStructureVariables>;
  operationName: string;
}
export const deleteFeeStructureRef: DeleteFeeStructureRef;

export function deleteFeeStructure(vars: DeleteFeeStructureVariables): MutationPromise<DeleteFeeStructureData, DeleteFeeStructureVariables>;
export function deleteFeeStructure(dc: DataConnect, vars: DeleteFeeStructureVariables): MutationPromise<DeleteFeeStructureData, DeleteFeeStructureVariables>;

interface SaveServiceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: SaveServiceVariables): MutationRef<SaveServiceData, SaveServiceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: SaveServiceVariables): MutationRef<SaveServiceData, SaveServiceVariables>;
  operationName: string;
}
export const saveServiceRef: SaveServiceRef;

export function saveService(vars: SaveServiceVariables): MutationPromise<SaveServiceData, SaveServiceVariables>;
export function saveService(dc: DataConnect, vars: SaveServiceVariables): MutationPromise<SaveServiceData, SaveServiceVariables>;

interface GetMySavedServiceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetMySavedServiceVariables): QueryRef<GetMySavedServiceData, GetMySavedServiceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetMySavedServiceVariables): QueryRef<GetMySavedServiceData, GetMySavedServiceVariables>;
  operationName: string;
}
export const getMySavedServiceRef: GetMySavedServiceRef;

export function getMySavedService(vars: GetMySavedServiceVariables, options?: ExecuteQueryOptions): QueryPromise<GetMySavedServiceData, GetMySavedServiceVariables>;
export function getMySavedService(dc: DataConnect, vars: GetMySavedServiceVariables, options?: ExecuteQueryOptions): QueryPromise<GetMySavedServiceData, GetMySavedServiceVariables>;

interface ListMySavedServicesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMySavedServicesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListMySavedServicesData, undefined>;
  operationName: string;
}
export const listMySavedServicesRef: ListMySavedServicesRef;

export function listMySavedServices(options?: ExecuteQueryOptions): QueryPromise<ListMySavedServicesData, undefined>;
export function listMySavedServices(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMySavedServicesData, undefined>;

interface UpdateSavedServiceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateSavedServiceVariables): MutationRef<UpdateSavedServiceData, UpdateSavedServiceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateSavedServiceVariables): MutationRef<UpdateSavedServiceData, UpdateSavedServiceVariables>;
  operationName: string;
}
export const updateSavedServiceRef: UpdateSavedServiceRef;

export function updateSavedService(vars: UpdateSavedServiceVariables): MutationPromise<UpdateSavedServiceData, UpdateSavedServiceVariables>;
export function updateSavedService(dc: DataConnect, vars: UpdateSavedServiceVariables): MutationPromise<UpdateSavedServiceData, UpdateSavedServiceVariables>;

interface DeleteSavedServiceRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteSavedServiceVariables): MutationRef<DeleteSavedServiceData, DeleteSavedServiceVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteSavedServiceVariables): MutationRef<DeleteSavedServiceData, DeleteSavedServiceVariables>;
  operationName: string;
}
export const deleteSavedServiceRef: DeleteSavedServiceRef;

export function deleteSavedService(vars: DeleteSavedServiceVariables): MutationPromise<DeleteSavedServiceData, DeleteSavedServiceVariables>;
export function deleteSavedService(dc: DataConnect, vars: DeleteSavedServiceVariables): MutationPromise<DeleteSavedServiceData, DeleteSavedServiceVariables>;

