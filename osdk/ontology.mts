import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPhonologicalTopology = defineObject({
  apiName: "PhonologicalTopology",
  displayName: "Phonological Topology",
  pluralDisplayName: "Phonological Topologys",
  description: "A network topology model representing the phonological structure of a language family or type.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    topologyType: str(),
    nodeCount: int(),
    edgeCount: int(),
    density: dbl(),
    exportTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLanguageFamily = defineObject({
  apiName: "LanguageFamily",
  displayName: "Language Family",
  pluralDisplayName: "Language Familys",
  description: "A linguistic grouping of languages that share common phonological or structural properties.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    familyName: str(),
    romajiName: str(),
    speakerCount: int(),
    isAttested: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhonemeNode = defineObject({
  apiName: "PhonemeNode",
  displayName: "Phoneme Node",
  pluralDisplayName: "Phoneme Nodes",
  description: "A discrete phonological unit represented as a node within a topology graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phonemeSymbol: str(),
    romajiLabel: str(),
    phonologicalWeight: dbl(),
    isTerminal: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTopologyEdge = defineObject({
  apiName: "TopologyEdge",
  displayName: "Topology Edge",
  pluralDisplayName: "Topology Edges",
  description: "A directed or undirected connection between phoneme nodes within a topology.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    edgeWeight: dbl(),
    isDirected: bool(),
    relationshipType: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVisualizationArtifact = defineObject({
  apiName: "VisualizationArtifact",
  displayName: "Visualization Artifact",
  pluralDisplayName: "Visualization Artifacts",
  description: "A rendered or exportable visualization of a phonological topology using TypeGPU/WebGPU.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    renderEngine: str(),
    shaderFile: str(),
    renderTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTopologyDataset = defineObject({
  apiName: "TopologyDataset",
  displayName: "Topology Dataset",
  pluralDisplayName: "Topology Datasets",
  description: "A JSON dataset file containing exported topology data for a specific language or topology type.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    datasetPath: str(),
    formatVersion: str(),
    recordCount: int(),
    lastModified: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasPhonemeNode = defineLink({
  apiName: "hasPhonemeNode",
  one: {
    object: objPhonologicalTopology,
    metadata: {
      apiName: "phonemeNodes",
      displayName: "phonemeNodes",
      pluralDisplayName: "phonemeNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhonemeNode,
    metadata: {
      apiName: "containingTopology",
      displayName: "containingTopology",
      pluralDisplayName: "containingTopology",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClassifiesLanguage = defineLink({
  apiName: "classifiesLanguage",
  one: {
    object: objLanguageFamily,
    metadata: {
      apiName: "topologies",
      displayName: "topologies",
      pluralDisplayName: "topologies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhonologicalTopology,
    metadata: {
      apiName: "classifiedFamily",
      displayName: "classifiedFamily",
      pluralDisplayName: "classifiedFamily",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRendersTopology = defineLink({
  apiName: "rendersTopology",
  one: {
    object: objVisualizationArtifact,
    metadata: {
      apiName: "renderedTopology",
      displayName: "renderedTopology",
      pluralDisplayName: "renderedTopology",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhonologicalTopology,
    metadata: {
      apiName: "renderingArtifacts",
      displayName: "renderingArtifacts",
      pluralDisplayName: "renderingArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContainsDataset = defineLink({
  apiName: "containsDataset",
  one: {
    object: objPhonologicalTopology,
    metadata: {
      apiName: "datasets",
      displayName: "datasets",
      pluralDisplayName: "datasets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTopologyDataset,
    metadata: {
      apiName: "sourceTopology",
      displayName: "sourceTopology",
      pluralDisplayName: "sourceTopology",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "phonosematicTopologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "phonosematicTopologyGovernedRecords",
      displayName: "phonosematicTopologyGovernedRecords",
      pluralDisplayName: "phonosematicTopologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhonologicalTopology,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "phonosematicTopologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "phonosematicTopologyDomainItems",
      displayName: "phonosematicTopologyDomainItems",
      pluralDisplayName: "phonosematicTopologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhonologicalTopology,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionExportTopologyJson = defineCreateObjectAction({
  objectType: objTopologyDataset,
  apiName: "export-topology-json",
  displayName: "Export Topology to JSON",
  description: "Exports a phonological topology into a JSON dataset file using the export-topologies script.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    datasetPath: reqStr(),
    formatVersion: reqStr(),
    recordCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGpuVisualization = defineCreateObjectAction({
  objectType: objVisualizationArtifact,
  apiName: "render-gpu-visualization",
  displayName: "Render GPU Visualization",
  description: "Triggers a TypeGPU/WebGPU rendering pass for a phonological topology using WGSL shaders.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactPath: reqStr(),
    renderEngine: reqStr(),
    shaderFile: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterLanguageFamily = defineCreateObjectAction({
  objectType: objLanguageFamily,
  apiName: "register-language-family",
  displayName: "Register Language Family",
  description: "Registers a new language family with associated phonological topology classifications.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    familyName: reqStr(),
    romajiName: reqStr(),
    speakerCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdatePhonemeWeight = defineCreateObjectAction({
  objectType: objPhonemeNode,
  apiName: "update-phoneme-weight",
  displayName: "Update Phoneme Weight",
  description: "Adjusts the phonological weight or salience of a phoneme node based on corpus analysis.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phonemeSymbol: reqStr(),
    romajiLabel: reqStr(),
    phonologicalWeight: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateTopologyStructure = defineCreateObjectAction({
  objectType: objPhonologicalTopology,
  apiName: "validate-topology-structure",
  displayName: "Validate Topology Structure",
  description: "Runs structural validation checks on a topology to ensure graph consistency and connectivity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    topologyType: reqStr(),
    nodeCount: reqInt(),
    edgeCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
