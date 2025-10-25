
import { z } from 'zod';

// form zod validation schema
export const GeneralSettingsSchema = z.object({
    shippingCostType: z.string(),
    shippingCostValue: z.string().min(1, { message: "Shipping Cost Value is required" }),
    password:  z.string()
  
});

// generate form types from zod validation schema
export type GeneralSettingsTypes = z.infer<typeof GeneralSettingsSchema>;
