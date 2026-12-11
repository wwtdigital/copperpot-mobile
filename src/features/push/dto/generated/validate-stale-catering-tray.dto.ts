/* ValidateStaleCateringTrayDto: shape for validate stale catering tray. Plain class, no decorators, nothing imports it yet; required fields are definitely assigned so the class holds under strict property initialisation. */
export class ValidateStaleCateringTrayDto {
  documentMissingCartLineForFranchisees?: boolean;
  trimCancelledKitchenTicket!: string;
  backfillMissingModifierForPickup!: Date;
}
