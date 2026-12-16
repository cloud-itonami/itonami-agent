import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace grantKotobaConsent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    consentId: {
      displayName: 'ConsentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentScope: {
      displayName: 'ConsentScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    granted: {
      displayName: 'Granted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    grantedAt: {
      displayName: 'GrantedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    revokedAt: {
      displayName: 'RevokedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sessionId: {
      displayName: 'SessionId';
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
   * Records a user consent grant for a specific scope within an active worktree session.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly consentId: ActionParam.PrimitiveType<'string'>;

    readonly consentScope: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly granted: ActionParam.PrimitiveType<'boolean'>;

    readonly grantedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly revokedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a user consent grant for a specific scope within an active worktree session.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: grantKotobaConsent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<grantKotobaConsent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a user consent grant for a specific scope within an active worktree session.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} consentId
 * @param {ActionParam.PrimitiveType<"string">} consentScope
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} granted
 * @param {ActionParam.PrimitiveType<"timestamp">} [grantedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [revokedAt]
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface grantKotobaConsent extends ActionDefinition<grantKotobaConsent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'grantKotobaConsent';
    description: 'Records a user consent grant for a specific scope within an active worktree session.';
    displayName: 'Grant Kotoba Consent';
    modifiedEntities: {
      KotobaConsentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: grantKotobaConsent.ParamsDefinition;
    rid: 'ri.action.grant-kotoba-consent';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'grant-kotoba-consent';

    signatures: grantKotobaConsent.Signatures;
  };
  apiName: 'grantKotobaConsent';
  type: 'action';
  unsanitizedApiName: 'grant-kotoba-consent';
  osdkMetadata: typeof $osdkMetadata;
}

export const grantKotobaConsent: grantKotobaConsent = {
  apiName: 'grantKotobaConsent',
  type: 'action',
  unsanitizedApiName: 'grant-kotoba-consent',
  osdkMetadata: $osdkMetadata,
};
