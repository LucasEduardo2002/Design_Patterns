import CreditCard from './CredtCard';
import DebitCard from './DebitCard';
import NubankRewards from './NubankRewards';

const card = new CreditCard();
const card1 = new DebitCard();
const card3 = new NubankRewards();

card.validade();
card.collectPayment();

card3.validade();
card3.collectPayment();
