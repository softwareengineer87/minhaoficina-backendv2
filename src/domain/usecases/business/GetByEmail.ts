import { BusinessRepository } from "../../../infra/repository/business/BusinessRepository";

class GetByEmail {

  constructor(readonly businessRepository: BusinessRepository) { }

  async execute(email: string): Promise<Output> {
    const business = await this.businessRepository.getByEmail(email);
    return {
      businessId: business?.getBusinessId(),
      name: business?.getName(),
      email: business?.getEmail(),
      password: business?.getPassword(),
      cpf: business?.getCpf()
    }
  }

}

type Output = {
  businessId: string | undefined;
  name: string | undefined;
  email: string | undefined;
  password: string | undefined;
  cpf: string | undefined;
}

export { GetByEmail }

