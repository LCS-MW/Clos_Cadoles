<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Auto-generated Migration: Please modify to your needs!
 */
final class Version20260326212041 extends AbstractMigration
{
    public function getDescription(): string
    {
        return '';
    }

    public function up(Schema $schema): void
    {
        $this->addSql(<<<SQL
            INSERT INTO plat (id, prix, category, type, allergenes, is_visible, vues) VALUES
            (101, '22', 'entree', 'poisson', '["molluscs", "nuts"]', true, 0),
            (102, '19', 'entree', 'viande', '["eggs", "milk", "gluten"]', true, 0),
            (103, '28', 'entree', 'poisson', '["crustaceans", "milk", "gluten", "eggs", "sulphites"]', true, 0),
            (104, '34', 'plat', 'poisson', '["fish", "milk", "celery"]', true, 0),
            (105, '42', 'plat', 'viande', '["milk", "sulphites"]', true, 0),
            (106, '29', 'plat', 'vegetarien', '["milk"]', true, 0),
            (107, '14', 'dessert', 'vegetarien', '["eggs", "milk"]', true, 0),
            (108, '16', 'dessert', 'vegetarien', '["milk", "gluten", "nuts", "eggs"]', true, 0),
            (109, '15', 'dessert', 'vegetarien', '["gluten", "milk", "eggs"]', true, 0)
        SQL);

        $this->addSql(<<<SQL
            INSERT INTO plat_translation (translatable_id, locale, nom, description, description_detaillee) VALUES
            (101, 'fr', 'Carpaccio de Saint-Jacques', 'Fines tranches marinées au citron vert, huile de truffe blanche et éclats de noisettes torréfiées.', 'Notre carpaccio de Saint-Jacques est une ode à la fraîcheur océanique. Les noix, sélectionnées avec soin, sont tranchées à cru et marinées dans un jus de citron vert pour réveiller leurs saveurs. L''ajout délicat d''huile de truffe blanche apporte une profondeur terreuse unique, contrastant à merveille avec le croquant gourmand des noisettes du Piémont torréfiées. Une entrée toute en légèreté et en élégance.'),
            (101, 'en', 'Scallop Carpaccio', 'Thinly sliced scallops marinated in lime, white truffle oil, and roasted hazelnut chips.', 'Our scallop carpaccio is an ode to oceanic freshness. The carefully selected scallops are sliced raw and marinated in lime juice to awaken their flavors. A delicate touch of white truffle oil brings a unique earthy depth, beautifully contrasting with the gourmet crunch of roasted Piedmont hazelnuts. A light and elegant starter.'),

            (102, 'fr', 'L''Œuf Parfait & Champignons', 'Cuit à basse température, velouté de cèpes, tuile de pain au levain et lard colonnata.', 'L''œuf est cuit avec une précision millimétrée à 64 degrés pour obtenir un blanc soyeux et un jaune d''une texture fondante irrésistible. Il repose sur un velouté de cèpes onctueux aux arômes puissants de sous-bois. Une tuile de pain au levain maison et un voile de lard de Colonnata, fondant à la chaleur du plat, viennent apporter la juste dose de croustillant et de gourmandise.'),
            (102, 'en', 'Perfect Egg & Mushrooms', 'Slow-cooked perfect egg, porcini mushroom velouté, sourdough crisp, and Colonnata lardo.', 'The egg is cooked with millimeter precision at 64 degrees to achieve a silky white and an irresistible, runny yolk. It rests on a creamy porcini mushroom velouté with powerful woodland aromas. A homemade sourdough crisp and a veil of Colonnata lardo, melting from the dish''s heat, add the perfect amount of crunch and indulgence.'),

            (103, 'fr', 'Raviole de Homard Bleu', 'Bisque crémeuse au cognac, estragon frais et légumes croquants.', 'Un plat signature où l''élégance du homard bleu breton est mise à l''honneur. La chair tendre et iodée est emprisonnée dans une raviole artisanale fondante. Elle est servie généreusement nappée d''une bisque corsée, flambée au cognac et infusée à l''estragon frais. De fins bâtonnets de légumes de saison légèrement croquants viennent équilibrer ce plat riche et réconfortant.'),
            (103, 'en', 'Blue Lobster Ravioli', 'Blue lobster ravioli, creamy Cognac bisque, fresh tarragon, and crunchy vegetables.', 'A signature dish showcasing the elegance of Breton blue lobster. The tender, briny meat is enveloped in a delicate, artisanal ravioli. It is generously coated in a rich bisque, flambéed with Cognac and infused with fresh tarragon. Thin batons of slightly crunchy seasonal vegetables balance this rich and comforting dish.'),

            (104, 'fr', 'Filet de Bar Sauvage', 'Rôti sur peau, mousseline de céleri rave à la vanille et beurre blanc aux agrumes.', 'Pêché à la ligne, notre bar sauvage est rôti sur sa peau pour garantir un croustillant parfait tout en préservant une chair nacrée et juteuse. Il est accompagné d''une mousseline de céleri-rave veloutée, subtilement parfumée à la vanille de Madagascar. Pour lier le tout, notre chef a imaginé un beurre blanc revisité aux agrumes, apportant une belle acidité qui réveille le palais.'),
            (104, 'en', 'Wild Sea Bass Fillet', 'Pan-roasted wild sea bass on the skin, vanilla celeriac mousseline, and citrus beurre blanc.', 'Line-caught, our wild sea bass is pan-roasted on its skin to ensure a perfect crunch while keeping the flesh pearly and juicy. It is accompanied by a velvety celeriac mousseline, subtly flavored with Madagascar vanilla. To bring it all together, our chef has created a modern citrus beurre blanc, adding a beautiful acidity that awakens the palate.'),

            (105, 'fr', 'Filet de Bœuf Rossini', 'Cœur de filet, escalope de foie gras poêlée, pommes grenailles et jus corsé à la truffe.', 'Un grand classique de la gastronomie française, exécuté dans les règles de l''art. Un cœur de filet de bœuf d''une tendreté exceptionnelle, surmonté d''une généreuse escalope de foie gras poêlée minute. L''ensemble est magnifié par un jus de viande réduit de longues heures et intensément parfumé à la truffe noire. Servi avec des pommes grenailles fondantes confites au beurre.'),
            (105, 'en', 'Beef Tenderloin Rossini', 'Beef tenderloin heart, pan-seared foie gras, new potatoes, and rich truffle jus.', 'A great classic of French gastronomy, executed to perfection. An exceptionally tender heart of beef tenderloin, topped with a generous, freshly pan-seared slice of foie gras. The dish is magnified by a meat jus reduced for hours and intensely flavored with black truffle. Served with melt-in-the-mouth buttery new potatoes.'),

            (106, 'fr', 'Risotto Acquerello', 'Riz carnaroli vieilli, safran de Provence, parmesan 24 mois et asperges vertes croquantes.', 'Nous utilisons le riz Acquerello, vieilli plusieurs années, réputé comme le meilleur riz au monde pour sa tenue à la cuisson et sa capacité à absorber les saveurs. Il est cuisiné lentement avec un bouillon végétal riche, du safran de Provence pour une couleur dorée et des notes florales, et crémé avec un authentique Parmigiano Reggiano affiné 24 mois. Quelques pointes d''asperges vertes apportent une touche de fraîcheur printanière.'),
            (106, 'en', 'Acquerello Risotto', 'Aged Carnaroli rice, Provence saffron, 24-month Parmesan, and crunchy green asparagus.', 'We use aged Acquerello rice, renowned as the world''s best rice for its texture and ability to absorb flavors. It is slow-cooked in a rich vegetable broth, with Provence saffron for a golden color and floral notes, and creamed with authentic 24-month aged Parmigiano Reggiano. A few tips of green asparagus add a touch of spring freshness.'),

            (107, 'fr', 'La Pavlova Exotique', 'Meringue craquante, chantilly mascarpone vanillée, mangue fraîche et coulis de passion.', 'Un dessert qui joue sur les textures et l''évasion. Une meringue française cuite à cœur, craquante à l''extérieur et légèrement fondante à l''intérieur, sert de nid à une généreuse chantilly au mascarpone infusée à la vanille. Le contraste fruité est apporté par une brunoise de mangue fraîche et un coulis de fruit de la passion acidulé qui vient titiller les papilles.'),
            (107, 'en', 'Exotic Pavlova', 'Crisp meringue, vanilla mascarpone whipped cream, fresh mango, and passion fruit coulis.', 'A dessert that plays with textures and escapism. A traditional French meringue, crisp on the outside and slightly marshmallowy inside, serves as a nest for a generous vanilla-infused mascarpone whipped cream. The fruity contrast is brought by diced fresh mango and a tangy passion fruit coulis that tickles the taste buds.'),

            (108, 'fr', 'Le Tout Chocolat', 'Entremets chocolat noir 70%, cœur coulant praliné et glace noisette du Piémont.', 'Pensé pour les véritables amateurs de cacao, cet entremets associe une mousse aérienne au chocolat noir 70% de couverture à un cœur coulant intensément praliné. Une fine base de biscuit croquant apporte de la mâche, tandis qu''une quenelle de glace artisanale à la noisette du Piémont vient rafraîchir le palais et adoucir la puissance du chocolat.'),
            (108, 'en', 'The All-Chocolate', '70% dark chocolate entremets, flowing praline core, and Piedmont hazelnut ice cream.', 'Created for true cocoa lovers, this entremets combines a light 70% dark chocolate mousse with an intensely flowing praline core. A thin, crunchy biscuit base adds texture, while a scoop of artisanal Piedmont hazelnut ice cream refreshes the palate and mellows the power of the chocolate.'),

            (109, 'fr', 'Millefeuille Vanille Bourbon', 'Pâte feuilletée inversée caramélisée, crème légère à la vanille de Madagascar.', 'Notre millefeuille est monté minute pour garantir un croustillant absolu. La pâte feuilletée, réalisée selon la méthode "inversée" complexe, est caramélisée au four pour des notes légèrement ambrées. Elle alterne avec une crème diplomate d''une incroyable légèreté, généreusement piquetée de grains de vanille Bourbon de Madagascar. Un délice intemporel.'),
            (109, 'en', 'Bourbon Vanilla Millefeuille', 'Caramelized inverted puff pastry, light Madagascar vanilla cream.', 'Our millefeuille is assembled to order to guarantee absolute crispness. The puff pastry, made using the complex "inverted" method, is caramelized in the oven for slightly amber notes. It alternates with an incredibly light diplomat cream, generously speckled with Madagascar Bourbon vanilla beans. A timeless delight.')
        SQL);
    }

    public function down(Schema $schema): void
    {
        // this down() migration is auto-generated, please modify it to your needs

    }
}
