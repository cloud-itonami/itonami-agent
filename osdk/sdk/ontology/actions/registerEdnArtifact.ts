import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerEdnArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dualMaintenanceMode: {
      displayName: 'DualMaintenanceMode';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    relativePath: {
      displayName: 'RelativePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repoId: {
      displayName: 'RepoId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    schemaKind: {
      displayName: 'SchemaKind';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceSha256: {
      displayName: 'SourceSha256';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new EDN artifact into the index with source hash and schema classification.
   */
  export interface Params {
    readonly artifactId: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dualMaintenanceMode?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly relativePath: ActionParam.PrimitiveType<'string'>;

    readonly repoId: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly schemaKind?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceSha256: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new EDN artifact into the index with source hash and schema classification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerEdnArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerEdnArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new EDN artifact into the index with source hash and schema classification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactId
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [dualMaintenanceMode]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} relativePath
 * @param {ActionParam.PrimitiveType<"string">} repoId
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [schemaKind]
 * @param {ActionParam.PrimitiveType<"string">} sourceSha256
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerEdnArtifact extends ActionDefinition<registerEdnArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerEdnArtifact';
    description: 'Registers a new EDN artifact into the index with source hash and schema classification.';
    displayName: 'Register EDN Artifact';
    modifiedEntities: {
      EdnArtifactIndex: {
        created: true;
        modified: false;
      };
    };
    parameters: registerEdnArtifact.ParamsDefinition;
    rid: 'ri.action.register-edn-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-edn-artifact';

    signatures: registerEdnArtifact.Signatures;
  };
  apiName: 'registerEdnArtifact';
  type: 'action';
  unsanitizedApiName: 'register-edn-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerEdnArtifact: registerEdnArtifact = {
  apiName: 'registerEdnArtifact',
  type: 'action',
  unsanitizedApiName: 'register-edn-artifact',
  osdkMetadata: $osdkMetadata,
};
