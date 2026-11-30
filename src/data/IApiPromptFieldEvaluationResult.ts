import type { PromptFieldRejectionReason } from '../constants/PromptFieldRejectionReason';

export interface IApiPromptFieldEvaluation {
    AdditionalFieldGuid: string;
    EvaluatedAt: string;
    EvaluatedByUserGuid: string | null;
}

export interface IApiPromptFieldEvaluationResult {
    Value: string | null;
    RejectionReason: PromptFieldRejectionReason | null;
    Evaluation: IApiPromptFieldEvaluation | null;
}
