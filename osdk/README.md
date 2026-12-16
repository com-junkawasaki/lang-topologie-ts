<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/lang-topologie-ts — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-lang-topologie-ts-v1`
- **Display Name**: Phonosematic Computational Topology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `phonosematicTopologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `phonosematicTopologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PhonologicalTopology` (PK: `entityId`) — A network topology model representing the phonological structure of a language family or type.
- `LanguageFamily` (PK: `entityId`) — A linguistic grouping of languages that share common phonological or structural properties.
- `PhonemeNode` (PK: `entityId`) — A discrete phonological unit represented as a node within a topology graph.
- `TopologyEdge` (PK: `entityId`) — A directed or undirected connection between phoneme nodes within a topology.
- `VisualizationArtifact` (PK: `entityId`) — A rendered or exportable visualization of a phonological topology using TypeGPU/WebGPU.
- `TopologyDataset` (PK: `entityId`) — A JSON dataset file containing exported topology data for a specific language or topology type.
