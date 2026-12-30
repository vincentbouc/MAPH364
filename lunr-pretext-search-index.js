var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "preface",
  "level": "1",
  "url": "preface.html",
  "type": "Preface",
  "number": "",
  "title": "Motivation",
  "body": " Motivation  Symmetry is the language of modern physics. When confronted with a physical system, the theoretical physicist's main tool to formulate a mathematical description of the system is to study its symmetries. Those correspond to transformations of the physical system that leave the physics invariant.  The mathematical language for studying transformations and symmetries is group theory. This is why group theory is omnipresent in modern theoretical physics. We study what kind of transformations leave a physical system invariant; those transformations generally form an abstract group (the symmetry group of the system), and then we use the language of group theory to describe the physical system.  Groups are defined abstractly. But what they consist of is a set of symmetries (of an object, a theory, etc.) that is closed under composition and contains inverse operations. Most symmetries of nature are of that sort, which is why group theory appears universally.  But in fact in physics what we are interested in is how groups act on something: an object, a theory. This is what representation theory is about: it represents the elements of a group as acting on something. While in geometry, one may ask what the symmetries of a particular object are, in representation theory, the question is turned around: given a group, what kind of objects does it act on? This is the central theme of representation theory.  In particular, in physics groups of symmetries act on the space of solutions of a physical system. This is given by a representation of the symmetry group. Understanding the details of this representation tells us a lot about the properties of the possible solutions (or particles, fields, etc.)  Therefore, by studying group theory and representation theory, we will learn a lot about physical entities. We will see how the spin of a particle arises naturally in terms of representations, how particles in the Standard Model transform according to representations of the gauge group , how these representations naturally give rise to the idea of Grand Unified Theories, etc. Cool stuff!  "
},
{
  "id": "front-5",
  "level": "1",
  "url": "front-5.html",
  "type": "Acknowledgements",
  "number": "",
  "title": "References",
  "body": " References  These lecture notes are not meant to be original. They are heavily influenced by already existing lecture notes and textbooks on group theory in physics. The main references that I have been using are:  Anthony Zee, Group Theory in a Nutshell for Physicists , Princeton University Press, 2016.  Dimitri Vvedensky, lecture notes on Group Theory .  Jock McOrist, lecture notes on Representation Theory .  Eugene A. Lim, lecture notes on Symmetry in Physics .    "
},
{
  "id": "front-6",
  "level": "1",
  "url": "front-6.html",
  "type": "Acknowledgements",
  "number": "",
  "title": "AI disclosure",
  "body": " AI disclosure  These lecture notes were originally written in 2019-2020, well before the AI revolution in mathematics, and hence AI was not used in writing these lecture notes. However, Claude Opus 5.6 (Anthropic) was used in December 2026 to review the lecture notes and fix typos and small mistakes.  "
},
{
  "id": "section-group",
  "level": "1",
  "url": "section-group.html",
  "type": "Section",
  "number": "1.1",
  "title": "Groups",
  "body": " Groups   In this chapter we introduce the abstract concept of groups and study its properties.    You should be able to:   Recall the definition of a group.  Recognize various groups that occur frequently in physics and mathematics.  Show in particular examples that the group axioms are satisfied.  Distinguish between discrete, finite and continuous groups.  Determine whether a group is abelian.     Definition  In physics, we think of symmetries in terms of transformations of a system (think of rotations), that we can compose with each other. What we want to do here is capture the abstract properties that are shared by all such symmetry transformations. This is what the abstract concept of a group does. Basically, a group is a set with a binary operation (composition) that satisfies a bunch of axioms.   Group   A group is a set with a binary operation , which we call composition or multiplication, that satisfies the following axioms:   Closure : For all , .  Associativity : For all , .  Identity : There exists a group element , known as the identity, such that for all .  Inverses : For all , there exists an element such that .      It is easy to show a few elementary properties of groups:  The identity element of a group is always unique.  For each element , there is a unique inverse .  In a group, implies , and implies , as expected.    Prove these three properties.  We can further categorize groups according to some of their properties:   Abelian groups  If for all , i.e. composition is commutative, then we say that is abelian . We say that it is non-abelian otherwise.    Finite groups  If has a finite number of elements, we say that the group is finite . We call the order of .    Continuous and discrete groups  If we write , then the index can be either discrete or continuous. Note that a discrete group can well be infinite.     Examples  You already know many examples of groups. Let us look at a few of them:   Rotations  Rotations in two-dimensional space form a group, denoted by , which is an abelian continuous group. Rotations in three-dimensional space also form a group, which is denoted by , which happens to be non-abelian. Similarly, rotations in dimensions form the group , which is non-abelian for .    and under addition  The set with the operation of addition forms an abelian continuous group. If we restrict to the subset of integers , we still get an infinite abelian group, but it is now discrete.    The trivial group  The group with only one element forms a group under multiplication, but it is a rather boring one. It is called the trivial group .    The cyclic group  The two square roots of 1, , form the group under multiplication, which is an abelian discrete group of order 2. More generally, the 'th roots of unity, form the group under multiplication, which is an abelian discrete group of order .    The unitary group  Complex numbers of norm 1, namely with , form an abelian continuous group under multiplication called .    Addition of integers mod  Addition of integers mod generates an abelian discrete group of order . The elements of the set are , with the operation of addition mod . This has in fact the same abstract group structure as defined above.    The symmetric group  The set of invertible mappings of a finite set with elements forms a group, which is denoted and called the symmetric group (or permutation group). The elements of the group are permutations of objects. There are such distinct permutations, so has order , and is non-abelian for .    The general linear groups and  The set of invertible linear maps of a vector space forms a continuous group, known as the general linear group of and denoted by . If , we write ; if , we write . We can also think of those as the sets of invertible matrices with the operation of matrix multiplication (with either real or complex entries).    The special linear groups and  The set of matrices with unit determinant under matrix multiplication also forms a continuous group, since . This is called the special linear group  for matrices with real entries, and for matrices with complex entries.    The Lorentz and Poincaré groups  Lorentz transformations in Minkowski space form a continuous group. If we also include translations, we obtain the Poincaré group.    "
},
{
  "id": "section-group-3",
  "level": "2",
  "url": "section-group.html#section-group-3",
  "type": "Objectives",
  "number": "1.1",
  "title": "",
  "body": " You should be able to:   Recall the definition of a group.  Recognize various groups that occur frequently in physics and mathematics.  Show in particular examples that the group axioms are satisfied.  Distinguish between discrete, finite and continuous groups.  Determine whether a group is abelian.   "
},
{
  "id": "definition-groups",
  "level": "2",
  "url": "section-group.html#definition-groups",
  "type": "Definition",
  "number": "1.1.1",
  "title": "Group.",
  "body": " Group   A group is a set with a binary operation , which we call composition or multiplication, that satisfies the following axioms:   Closure : For all , .  Associativity : For all , .  Identity : There exists a group element , known as the identity, such that for all .  Inverses : For all , there exists an element such that .     "
},
{
  "id": "section-group-4-5",
  "level": "2",
  "url": "section-group.html#section-group-4-5",
  "type": "Checkpoint",
  "number": "1.1.2",
  "title": "",
  "body": "Prove these three properties. "
},
{
  "id": "section-group-4-7",
  "level": "2",
  "url": "section-group.html#section-group-4-7",
  "type": "Definition",
  "number": "1.1.3",
  "title": "Abelian groups.",
  "body": " Abelian groups  If for all , i.e. composition is commutative, then we say that is abelian . We say that it is non-abelian otherwise.  "
},
{
  "id": "section-group-4-8",
  "level": "2",
  "url": "section-group.html#section-group-4-8",
  "type": "Definition",
  "number": "1.1.4",
  "title": "Finite groups.",
  "body": " Finite groups  If has a finite number of elements, we say that the group is finite . We call the order of .  "
},
{
  "id": "section-group-4-9",
  "level": "2",
  "url": "section-group.html#section-group-4-9",
  "type": "Definition",
  "number": "1.1.5",
  "title": "Continuous and discrete groups.",
  "body": " Continuous and discrete groups  If we write , then the index can be either discrete or continuous. Note that a discrete group can well be infinite.  "
},
{
  "id": "section-group-5-3",
  "level": "2",
  "url": "section-group.html#section-group-5-3",
  "type": "Example",
  "number": "1.1.6",
  "title": "Rotations.",
  "body": " Rotations  Rotations in two-dimensional space form a group, denoted by , which is an abelian continuous group. Rotations in three-dimensional space also form a group, which is denoted by , which happens to be non-abelian. Similarly, rotations in dimensions form the group , which is non-abelian for .  "
},
{
  "id": "section-group-5-4",
  "level": "2",
  "url": "section-group.html#section-group-5-4",
  "type": "Example",
  "number": "1.1.7",
  "title": "<span class=\"process-math\">\\(\\mathbb{R}\\)<\/span> and <span class=\"process-math\">\\(\\mathbb{Z}\\)<\/span> under addition.",
  "body": " and under addition  The set with the operation of addition forms an abelian continuous group. If we restrict to the subset of integers , we still get an infinite abelian group, but it is now discrete.  "
},
{
  "id": "section-group-5-5",
  "level": "2",
  "url": "section-group.html#section-group-5-5",
  "type": "Example",
  "number": "1.1.8",
  "title": "The trivial group.",
  "body": " The trivial group  The group with only one element forms a group under multiplication, but it is a rather boring one. It is called the trivial group .  "
},
{
  "id": "example-cyclic-roots",
  "level": "2",
  "url": "section-group.html#example-cyclic-roots",
  "type": "Example",
  "number": "1.1.9",
  "title": "The cyclic group <span class=\"process-math\">\\(\\mathbb{Z}_N\\)<\/span>.",
  "body": " The cyclic group  The two square roots of 1, , form the group under multiplication, which is an abelian discrete group of order 2. More generally, the 'th roots of unity, form the group under multiplication, which is an abelian discrete group of order .  "
},
{
  "id": "section-group-5-7",
  "level": "2",
  "url": "section-group.html#section-group-5-7",
  "type": "Example",
  "number": "1.1.10",
  "title": "The unitary group <span class=\"process-math\">\\(U(1)\\)<\/span>.",
  "body": " The unitary group  Complex numbers of norm 1, namely with , form an abelian continuous group under multiplication called .  "
},
{
  "id": "section-group-5-8",
  "level": "2",
  "url": "section-group.html#section-group-5-8",
  "type": "Example",
  "number": "1.1.11",
  "title": "Addition of integers mod <span class=\"process-math\">\\(N\\)<\/span>.",
  "body": " Addition of integers mod  Addition of integers mod generates an abelian discrete group of order . The elements of the set are , with the operation of addition mod . This has in fact the same abstract group structure as defined above.  "
},
{
  "id": "section-group-5-9",
  "level": "2",
  "url": "section-group.html#section-group-5-9",
  "type": "Example",
  "number": "1.1.12",
  "title": "The symmetric group <span class=\"process-math\">\\(S_n\\)<\/span>.",
  "body": " The symmetric group  The set of invertible mappings of a finite set with elements forms a group, which is denoted and called the symmetric group (or permutation group). The elements of the group are permutations of objects. There are such distinct permutations, so has order , and is non-abelian for .  "
},
{
  "id": "section-group-5-10",
  "level": "2",
  "url": "section-group.html#section-group-5-10",
  "type": "Example",
  "number": "1.1.13",
  "title": "The general linear groups <span class=\"process-math\">\\(GL(n,\\mathbb{R})\\)<\/span> and <span class=\"process-math\">\\(GL(n,\\mathbb{C})\\)<\/span>.",
  "body": " The general linear groups and  The set of invertible linear maps of a vector space forms a continuous group, known as the general linear group of and denoted by . If , we write ; if , we write . We can also think of those as the sets of invertible matrices with the operation of matrix multiplication (with either real or complex entries).  "
},
{
  "id": "section-group-5-11",
  "level": "2",
  "url": "section-group.html#section-group-5-11",
  "type": "Example",
  "number": "1.1.14",
  "title": "The special linear groups <span class=\"process-math\">\\(SL(n,\\mathbb{R})\\)<\/span> and <span class=\"process-math\">\\(SL(n,\\mathbb{C})\\)<\/span>.",
  "body": " The special linear groups and  The set of matrices with unit determinant under matrix multiplication also forms a continuous group, since . This is called the special linear group  for matrices with real entries, and for matrices with complex entries.  "
},
{
  "id": "section-group-5-12",
  "level": "2",
  "url": "section-group.html#section-group-5-12",
  "type": "Example",
  "number": "1.1.15",
  "title": "The Lorentz and Poincaré groups.",
  "body": " The Lorentz and Poincaré groups  Lorentz transformations in Minkowski space form a continuous group. If we also include translations, we obtain the Poincaré group.  "
},
{
  "id": "section-subgroup",
  "level": "1",
  "url": "section-subgroup.html",
  "type": "Section",
  "number": "1.2",
  "title": "Subgroups",
  "body": " Subgroups   You should be able to:   Determine whether a subset of a group is a subgroup.  Construct the orthogonal and unitary groups as subgroups of the general linear groups.  Determine the centre of a group.  Determine the cyclic subgroup generated by an element of a group.     Definition  The notion of a subgroup is rather obvious. But these are important in physics, for instance in the context of symmetry breaking. Suppose that a physical system is symmetric under a certain group of transformations. Then one could think of adding a perturbation to the system, for instance an extra term in the Lagrangian or Hamiltonian, that lowers the symmetry group to a subgroup of symmetries. This is captured by the concept of a subgroup.  The idea of subgroups is just like subspaces for vector spaces, which consist of subsets that are vector spaces in their own right.   Subgroups   A subset of a group is a subgroup if it is a group in its own right. We write .    Since is a group in its own right, it follows that any subgroup of contains the identity element . According to the definition, the group is a subgroup of itself. Also, for any , the subset containing only the identity element is a subgroup, known as the trivial subgroup . Those two subgroups are rather boring; we call them improper . We are interested in studying proper subgroups.    Examples  Some examples of subgroups:   Rotations in 3D around a fixed axis  Consider only rotations in three dimensions around a fixed axis. This gives a subgroup .    Permutations that leave some objects fixed  Consider only permutations of objects that leave objects fixed. This gives a subgroup , with .    The alternating group  We have not defined the parity of a permutation yet, but if we consider the subgroup of permutations that are even, we get the so-called alternating subgroup  .    Cyclic subgroup in  Consider the cyclic group , represented as the 'th roots of unity under multiplication. Let be an integer that divides . Then there is a subset of 'th roots of unity that are also 'th roots of unity; those form the subgroup . For instance, if we write , then we have a subgroup .    Integers and reals  The real numbers form a group under addition. If we restrict to the integers , then we get a subgroup under addition.    The subgroup  The set of all multiples of a positive integer , denoted by , is a subgroup of with respect to addition. In fact, all non-trivial subgroups of are of this form.   We can in fact construct many subgroups of and . Recall that we can think of and either as groups of real and complex invertible matrices (respectively), or as groups of invertible linear transformations on and . We can construct subgroups by restricting to matrices of special types, or by looking at linear transformations that preserve special structures on or .   The special linear groups  Since and consist of matrices with determinant 1, they form subgroups of and respectively.    The orthogonal group  We can start with , and consider the subset of orthogonal matrices, which we denote by . Recall that a matrix is orthogonal if .  The subset is a subgroup of , which we now check. First, the identity . Second, if , then , since . Therefore the subset is closed under matrix multiplication. Finally, if , then its inverse is also orthogonal, and hence in . Indeed, since , we have .  Orthogonal matrices also have a special interpretation in terms of linear transformations of . We want to look at linear transformations that preserve special structures on . In this case, we are interested in preserving the Euclidean scalar product on . Recall that given two column vectors , the Euclidean scalar product is given by If we apply a linear transformation , to get new vectors and , then Thus for all if and only if . In other words, is orthogonal, i.e. in . Therefore, can be thought of as the subgroup of invertible linear transformations of that preserve the Euclidean scalar product.  These transformations preserve length and angle. Indeed, the length squared of a vector is , thus if with orthogonal, then , and the length is preserved. But then, since with the angle between the vectors and , it follows from and the fact that and that , i.e. the angle between the vectors is also preserved.  But what transformations preserve length and angle? Rotations and reflections! So is the group generated by rotations and reflections in dimensions.    The special orthogonal group  Consider orthogonal matrices . Then , and , and hence . It is easy to convince yourself that rotations correspond to the subgroup of transformations with (which is the component of that is connected to the identity). We call this subgroup the special orthogonal group  . This is the group of rotations in dimensions.    Check that is a subgroup of .    The unitary group and special unitary group  We can do a similar construction for . Thinking of it as the group of invertible matrices with complex entries, we can first restrict to the subset of unitary matrices, namely matrices such that . Here we defined the adjoint (or Hermitian conjugate) of a matrix as , where denotes the matrix with the entries complex conjugated. Following the exact same steps as in the orthogonal case for real matrices, one can show that the subset of unitary matrices is a subgroup, which we call the unitary group  . For unitary matrices we have , and if we restrict to matrices with , we get the special unitary group  .  We can also think of unitary matrices as linear transformations of . What kind of transformations are those? They are the transformations that preserve the standard inner product on . Recall that given two vectors , we define the inner product as Thus, just as for orthogonal transformations, it is easy to see that unitary transformations preserve the inner product on . So the unitary subgroup can be understood as the subgroup of invertible linear transformations on that preserve the standard inner product.    The Lorentz group and its generalizations  Recall that the orthogonal group can be thought of as the subgroup of invertible linear transformations of that preserve the Euclidean scalar product. But instead of looking at the Euclidean notion of distance on , we could have started with a different scalar product. For instance, we could take to be Minkowski space, that is, equipped with the Minkowski scalar product: Note the different sign for the first term, which corresponds to the time direction in Minkowski space. We can look at the subset of linear transformations of that leave this notion of scalar product invariant. It forms a subgroup, which is denoted by . This is nothing but the Lorentz group of special relativity! Indeed, one can check that elements of are Lorentz transformations. So one can think of Lorentz transformations as rotations in Minkowski space .  (More precisely, is obtained by composing Lorentz transformations with parity and time reversal transformations, just as is obtained by composing reflections with rotations. Lorentz transformations correspond to the component of connected to the identity.)  In general, if we start with with a scalar product of the form the subset of linear transformations that preserve this inner product is denoted by , and is a subgroup of .    The symplectic group  Another interesting subgroup that plays an important role in physics is the symplectic group. Let , and be the symplectic matrix , where is the identity matrix. The subset of that leaves the antisymmetric bilinear form  invariant is a subgroup of , which is called the symplectic group and is denoted by . It is for instance fundamental in the more geometrical treatment of Hamiltonian mechanics.   Many of those groups will play a fundamental role in physics. In particular, we will see that and are intimately related, and so are and .    A few universal subgroups  There are a few particular subgroups that are rather universal. In some way, what we are doing now parallels what you did in linear algebra for vector spaces. We want to define the analog of the span of a subset, and the commutator of two elements, but in the context of abstract groups.   Subgroup generated by a subset of a group  Let be a subset of a finite group . The subgroup generated by , denoted by , is the union of and all inverses and products of the elements in .  In particular, if consists of a single element with , then we write for the subgroup generated by , which consists of the collection of integer powers of . Note that because is finite, we know that at some point for some integer . is called the cyclic subgroup generated by .   In fact, based on this, we can define the notion of cyclic groups.   Cyclic group  A cyclic group is a group generated by a single element. In other words, it is equal to one of its cyclic subgroups for some element , called a generator of .   Given a particular element of a group, we can also look at all elements that commute with it.   Centralizer and the centre of a group  Let . The set of elements of that commute with , denoted by , is called the centralizer of in . The set of elements of that commute with all elements of is called the centre of , and denoted by .   It is easy to show that both and are subgroups of . Moreover, is abelian by definition, and, clearly, is abelian if and only if , since all its elements commute with each other.   The definitions that we are making look very similar to the analogous definitions for vector spaces, but with replaced by the identity element . Indeed, the definitions that we are proposing reduce to the previous definitions for vector spaces when the group operation is considered to be vector space addition. In this case, the identity element for addition in a vector space is the zero vector, so would be replaced by , as needed.   We can also define the commutator of two elements of a group . But we need to keep in mind that we only have one operation to work with, namely group multiplication. The commutator should somehow measure how non-abelian a group is.   The commutator subgroup of a group  Let . The commutator  of and is defined by If and commute, then , thus we can think of the commutator as measuring how far from being abelian a group is. The subgroup generated by all commutators of elements of is called the commutator subgroup of .   If is abelian, then for all . The implication goes in the other direction as well. Thus a group is abelian if and only if its commutator subgroup is the trivial subgroup .   "
},
{
  "id": "section-subgroup-2",
  "level": "2",
  "url": "section-subgroup.html#section-subgroup-2",
  "type": "Objectives",
  "number": "1.2",
  "title": "",
  "body": " You should be able to:   Determine whether a subset of a group is a subgroup.  Construct the orthogonal and unitary groups as subgroups of the general linear groups.  Determine the centre of a group.  Determine the cyclic subgroup generated by an element of a group.   "
},
{
  "id": "section-subgroup-3-4",
  "level": "2",
  "url": "section-subgroup.html#section-subgroup-3-4",
  "type": "Definition",
  "number": "1.2.1",
  "title": "Subgroups.",
  "body": " Subgroups   A subset of a group is a subgroup if it is a group in its own right. We write .   "
},
{
  "id": "section-subgroup-4-3",
  "level": "2",
  "url": "section-subgroup.html#section-subgroup-4-3",
  "type": "Example",
  "number": "1.2.2",
  "title": "Rotations in 3D around a fixed axis.",
  "body": " Rotations in 3D around a fixed axis  Consider only rotations in three dimensions around a fixed axis. This gives a subgroup .  "
},
{
  "id": "section-subgroup-4-4",
  "level": "2",
  "url": "section-subgroup.html#section-subgroup-4-4",
  "type": "Example",
  "number": "1.2.3",
  "title": "Permutations that leave some objects fixed.",
  "body": " Permutations that leave some objects fixed  Consider only permutations of objects that leave objects fixed. This gives a subgroup , with .  "
},
{
  "id": "section-subgroup-4-5",
  "level": "2",
  "url": "section-subgroup.html#section-subgroup-4-5",
  "type": "Example",
  "number": "1.2.4",
  "title": "The alternating group <span class=\"process-math\">\\(A_n\\)<\/span>.",
  "body": " The alternating group  We have not defined the parity of a permutation yet, but if we consider the subgroup of permutations that are even, we get the so-called alternating subgroup  .  "
},
{
  "id": "section-subgroup-4-6",
  "level": "2",
  "url": "section-subgroup.html#section-subgroup-4-6",
  "type": "Example",
  "number": "1.2.5",
  "title": "Cyclic subgroup in <span class=\"process-math\">\\(\\mathbb{Z}_n\\)<\/span>.",
  "body": " Cyclic subgroup in  Consider the cyclic group , represented as the 'th roots of unity under multiplication. Let be an integer that divides . Then there is a subset of 'th roots of unity that are also 'th roots of unity; those form the subgroup . For instance, if we write , then we have a subgroup .  "
},
{
  "id": "section-subgroup-4-7",
  "level": "2",
  "url": "section-subgroup.html#section-subgroup-4-7",
  "type": "Example",
  "number": "1.2.6",
  "title": "Integers and reals.",
  "body": " Integers and reals  The real numbers form a group under addition. If we restrict to the integers , then we get a subgroup under addition.  "
},
{
  "id": "section-subgroup-4-8",
  "level": "2",
  "url": "section-subgroup.html#section-subgroup-4-8",
  "type": "Example",
  "number": "1.2.7",
  "title": "The subgroup <span class=\"process-math\">\\(m \\mathbb{Z}\\)<\/span>.",
  "body": " The subgroup  The set of all multiples of a positive integer , denoted by , is a subgroup of with respect to addition. In fact, all non-trivial subgroups of are of this form.  "
},
{
  "id": "section-subgroup-4-10",
  "level": "2",
  "url": "section-subgroup.html#section-subgroup-4-10",
  "type": "Example",
  "number": "1.2.8",
  "title": "The special linear groups.",
  "body": " The special linear groups  Since and consist of matrices with determinant 1, they form subgroups of and respectively.  "
},
{
  "id": "section-subgroup-4-11",
  "level": "2",
  "url": "section-subgroup.html#section-subgroup-4-11",
  "type": "Example",
  "number": "1.2.9",
  "title": "The orthogonal group <span class=\"process-math\">\\(O(n)\\)<\/span>.",
  "body": " The orthogonal group  We can start with , and consider the subset of orthogonal matrices, which we denote by . Recall that a matrix is orthogonal if .  The subset is a subgroup of , which we now check. First, the identity . Second, if , then , since . Therefore the subset is closed under matrix multiplication. Finally, if , then its inverse is also orthogonal, and hence in . Indeed, since , we have .  Orthogonal matrices also have a special interpretation in terms of linear transformations of . We want to look at linear transformations that preserve special structures on . In this case, we are interested in preserving the Euclidean scalar product on . Recall that given two column vectors , the Euclidean scalar product is given by If we apply a linear transformation , to get new vectors and , then Thus for all if and only if . In other words, is orthogonal, i.e. in . Therefore, can be thought of as the subgroup of invertible linear transformations of that preserve the Euclidean scalar product.  These transformations preserve length and angle. Indeed, the length squared of a vector is , thus if with orthogonal, then , and the length is preserved. But then, since with the angle between the vectors and , it follows from and the fact that and that , i.e. the angle between the vectors is also preserved.  But what transformations preserve length and angle? Rotations and reflections! So is the group generated by rotations and reflections in dimensions.  "
},
{
  "id": "section-subgroup-4-12",
  "level": "2",
  "url": "section-subgroup.html#section-subgroup-4-12",
  "type": "Example",
  "number": "1.2.10",
  "title": "The special orthogonal group <span class=\"process-math\">\\(SO(n)\\)<\/span>.",
  "body": " The special orthogonal group  Consider orthogonal matrices . Then , and , and hence . It is easy to convince yourself that rotations correspond to the subgroup of transformations with (which is the component of that is connected to the identity). We call this subgroup the special orthogonal group  . This is the group of rotations in dimensions.  "
},
{
  "id": "section-subgroup-4-13",
  "level": "2",
  "url": "section-subgroup.html#section-subgroup-4-13",
  "type": "Checkpoint",
  "number": "1.2.11",
  "title": "",
  "body": " Check that is a subgroup of .  "
},
{
  "id": "section-subgroup-4-14",
  "level": "2",
  "url": "section-subgroup.html#section-subgroup-4-14",
  "type": "Example",
  "number": "1.2.12",
  "title": "The unitary group <span class=\"process-math\">\\(U(n)\\)<\/span> and special unitary group <span class=\"process-math\">\\(SU(n)\\)<\/span>.",
  "body": " The unitary group and special unitary group  We can do a similar construction for . Thinking of it as the group of invertible matrices with complex entries, we can first restrict to the subset of unitary matrices, namely matrices such that . Here we defined the adjoint (or Hermitian conjugate) of a matrix as , where denotes the matrix with the entries complex conjugated. Following the exact same steps as in the orthogonal case for real matrices, one can show that the subset of unitary matrices is a subgroup, which we call the unitary group  . For unitary matrices we have , and if we restrict to matrices with , we get the special unitary group  .  We can also think of unitary matrices as linear transformations of . What kind of transformations are those? They are the transformations that preserve the standard inner product on . Recall that given two vectors , we define the inner product as Thus, just as for orthogonal transformations, it is easy to see that unitary transformations preserve the inner product on . So the unitary subgroup can be understood as the subgroup of invertible linear transformations on that preserve the standard inner product.  "
},
{
  "id": "section-subgroup-4-15",
  "level": "2",
  "url": "section-subgroup.html#section-subgroup-4-15",
  "type": "Example",
  "number": "1.2.13",
  "title": "The Lorentz group and its generalizations.",
  "body": " The Lorentz group and its generalizations  Recall that the orthogonal group can be thought of as the subgroup of invertible linear transformations of that preserve the Euclidean scalar product. But instead of looking at the Euclidean notion of distance on , we could have started with a different scalar product. For instance, we could take to be Minkowski space, that is, equipped with the Minkowski scalar product: Note the different sign for the first term, which corresponds to the time direction in Minkowski space. We can look at the subset of linear transformations of that leave this notion of scalar product invariant. It forms a subgroup, which is denoted by . This is nothing but the Lorentz group of special relativity! Indeed, one can check that elements of are Lorentz transformations. So one can think of Lorentz transformations as rotations in Minkowski space .  (More precisely, is obtained by composing Lorentz transformations with parity and time reversal transformations, just as is obtained by composing reflections with rotations. Lorentz transformations correspond to the component of connected to the identity.)  In general, if we start with with a scalar product of the form the subset of linear transformations that preserve this inner product is denoted by , and is a subgroup of .  "
},
{
  "id": "section-subgroup-4-16",
  "level": "2",
  "url": "section-subgroup.html#section-subgroup-4-16",
  "type": "Example",
  "number": "1.2.14",
  "title": "The symplectic group <span class=\"process-math\">\\(Sp(2n,\\mathbb{R})\\)<\/span>.",
  "body": " The symplectic group  Another interesting subgroup that plays an important role in physics is the symplectic group. Let , and be the symplectic matrix , where is the identity matrix. The subset of that leaves the antisymmetric bilinear form  invariant is a subgroup of , which is called the symplectic group and is denoted by . It is for instance fundamental in the more geometrical treatment of Hamiltonian mechanics.  "
},
{
  "id": "section-subgroup-5-3",
  "level": "2",
  "url": "section-subgroup.html#section-subgroup-5-3",
  "type": "Definition",
  "number": "1.2.15",
  "title": "Subgroup generated by a subset of a group.",
  "body": " Subgroup generated by a subset of a group  Let be a subset of a finite group . The subgroup generated by , denoted by , is the union of and all inverses and products of the elements in .  In particular, if consists of a single element with , then we write for the subgroup generated by , which consists of the collection of integer powers of . Note that because is finite, we know that at some point for some integer . is called the cyclic subgroup generated by .  "
},
{
  "id": "section-subgroup-5-5",
  "level": "2",
  "url": "section-subgroup.html#section-subgroup-5-5",
  "type": "Definition",
  "number": "1.2.16",
  "title": "Cyclic group.",
  "body": " Cyclic group  A cyclic group is a group generated by a single element. In other words, it is equal to one of its cyclic subgroups for some element , called a generator of .  "
},
{
  "id": "section-subgroup-5-7",
  "level": "2",
  "url": "section-subgroup.html#section-subgroup-5-7",
  "type": "Definition",
  "number": "1.2.17",
  "title": "Centralizer and the centre of a group.",
  "body": " Centralizer and the centre of a group  Let . The set of elements of that commute with , denoted by , is called the centralizer of in . The set of elements of that commute with all elements of is called the centre of , and denoted by .  "
},
{
  "id": "section-subgroup-5-9",
  "level": "2",
  "url": "section-subgroup.html#section-subgroup-5-9",
  "type": "Remark",
  "number": "1.2.18",
  "title": "",
  "body": " The definitions that we are making look very similar to the analogous definitions for vector spaces, but with replaced by the identity element . Indeed, the definitions that we are proposing reduce to the previous definitions for vector spaces when the group operation is considered to be vector space addition. In this case, the identity element for addition in a vector space is the zero vector, so would be replaced by , as needed.  "
},
{
  "id": "section-subgroup-5-11",
  "level": "2",
  "url": "section-subgroup.html#section-subgroup-5-11",
  "type": "Definition",
  "number": "1.2.19",
  "title": "The commutator subgroup of a group.",
  "body": " The commutator subgroup of a group  Let . The commutator  of and is defined by If and commute, then , thus we can think of the commutator as measuring how far from being abelian a group is. The subgroup generated by all commutators of elements of is called the commutator subgroup of .  "
},
{
  "id": "section-direct-product",
  "level": "1",
  "url": "section-direct-product.html",
  "type": "Section",
  "number": "1.3",
  "title": "Direct product",
  "body": " Direct product   You should be able to:   Calculate the direct product of two groups.  Determine when a group is the direct product of two of its subgroups.    We can also take products of groups to construct bigger groups. The natural operation is called direct product. This is analogous to the notion of direct sums of vector subspaces, where vectors are written as sums of vectors of different subspaces, such that the only common vector in the distinct subspaces is the zero vector.  Here we will first take the point of view where we study when a group is a direct product of two of its subgroups. We will then see how we can use the Cartesian product of two sets to naturally construct direct products of groups.   The direct product  A group is said to be the direct product of its subgroups and , which is denoted by , if the following conditions are satisfied:  All elements of commute with all elements of ;  The group identity is the only element common to and ;  Every can be written as for some and .     We can use this definition to construct bigger groups by taking direct products of groups:   Let and be groups. The Cartesian product can be given a group structure by defining the operation for all and . The resulting group is the direct product of the subgroups and , regarded as subgroups of .    Prove this proposition.    The Klein four-group, aka  An example of a direct product is the group (also called the Klein four-group ). Using the construction above, one can think of this group as consisting of the four elements , with the operation being component-wise multiplication. Note that this group is different from the cyclic group of order 4 ; for instance, in only two elements ( and ) square to the identity, while in all four elements square to the identity.   This notion of direct product is what is needed to make sense, for instance, of the gauge group of the Standard Model in particle physics, which is given by .  "
},
{
  "id": "section-direct-product-2",
  "level": "2",
  "url": "section-direct-product.html#section-direct-product-2",
  "type": "Objectives",
  "number": "1.3",
  "title": "",
  "body": " You should be able to:   Calculate the direct product of two groups.  Determine when a group is the direct product of two of its subgroups.   "
},
{
  "id": "section-direct-product-5",
  "level": "2",
  "url": "section-direct-product.html#section-direct-product-5",
  "type": "Definition",
  "number": "1.3.1",
  "title": "The direct product.",
  "body": " The direct product  A group is said to be the direct product of its subgroups and , which is denoted by , if the following conditions are satisfied:  All elements of commute with all elements of ;  The group identity is the only element common to and ;  Every can be written as for some and .    "
},
{
  "id": "section-direct-product-7",
  "level": "2",
  "url": "section-direct-product.html#section-direct-product-7",
  "type": "Proposition",
  "number": "1.3.2",
  "title": "",
  "body": " Let and be groups. The Cartesian product can be given a group structure by defining the operation for all and . The resulting group is the direct product of the subgroups and , regarded as subgroups of .  "
},
{
  "id": "section-direct-product-8",
  "level": "2",
  "url": "section-direct-product.html#section-direct-product-8",
  "type": "Checkpoint",
  "number": "1.3.3",
  "title": "",
  "body": " Prove this proposition.  "
},
{
  "id": "example-klein",
  "level": "2",
  "url": "section-direct-product.html#example-klein",
  "type": "Example",
  "number": "1.3.4",
  "title": "The Klein four-group, aka <span class=\"process-math\">\\(\\mathbb{Z}_2 \\times \\mathbb{Z}_2\\)<\/span>.",
  "body": " The Klein four-group, aka  An example of a direct product is the group (also called the Klein four-group ). Using the construction above, one can think of this group as consisting of the four elements , with the operation being component-wise multiplication. Note that this group is different from the cyclic group of order 4 ; for instance, in only two elements ( and ) square to the identity, while in all four elements square to the identity.  "
},
{
  "id": "section-multiplication-table",
  "level": "1",
  "url": "section-multiplication-table.html",
  "type": "Section",
  "number": "1.4",
  "title": "Multiplication table",
  "body": " Multiplication table   You should be able to:   Construct the multiplication table of a finite group.     The idea  So far we studied various examples of groups by giving explicit realizations of them. But in the end groups can be understood entirely abstractly, without referring to a particular realization of it. In this section we will focus on finite groups.  To specify a finite group all that we need to know is the number of elements in the set, and the result of multiplying these elements together. This is neatly encoded in the form of a multiplication table . Suppose that is a finite group of order . Then its multiplication table will be a square array with rows and columns labelled by elements of the group, and entries corresponding to the products of these elements:   An example of a multiplication table                               The rearrangement theorem  Before we construct multiplication tables, an interesting fact to note is that each element of a group appears once and only once in each row, and same for each column. This is sometimes formally stated as the rearrangement theorem :   Rearrangement theorem  Let be a finite group, and pick an element . Then contains each element of the group once and only once.    Suppose that two elements of are equal: for . Then multiply by on the left to get . This is a contradiction, since . Thus all elements of must be distinct. Since , it follows that all elements of must appear once and only once in . Thus the sets and are identical up to reordering of elements, hence the name of the theorem.     Groups of order 2 and 3  With this under our belt let us start by constructing the multiplication table for a group of order two. Let us write , where is the identity element. We know that , and . Since each element can appear once and only once in each row and column of the multiplication table, it follows that we must have , to get:   The multiplication table for the group of order 2                    Let us now move to groups with three elements . We know by definition of the identity that   Constructing the multiplication table for the group of order 3                             Further, the product cannot be equal to (resp. ), since otherwise we could multiply by (resp. ) on the left (resp. on the right) to conclude that (resp. ). Thus we must have . We then complete the table using the requirement that each element appears once and only once in each row and column (this is like sudoku! :-) ), to conclude that   Multiplication table for the group of order 3                             Again, this is the unique possibility. Hence there is a unique abstract group with three elements. Further, it is abelian, since the table is symmetric about its diagonal.  Going to higher order however we lose uniqueness. For groups with four elements, there are two distinct multiplication tables (corresponding to the groups and , see ). And for higher order groups there are many possibilities. I will not construct multiplication tables for groups of higher order, but if you like this kind of thing feel free to do it yourself as an exercise. Try for instance the symmetric group , which has order . Lots of fun!   "
},
{
  "id": "section-multiplication-table-2",
  "level": "2",
  "url": "section-multiplication-table.html#section-multiplication-table-2",
  "type": "Objectives",
  "number": "1.4",
  "title": "",
  "body": " You should be able to:   Construct the multiplication table of a finite group.   "
},
{
  "id": "section-multiplication-table-3-3",
  "level": "2",
  "url": "section-multiplication-table.html#section-multiplication-table-3-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "multiplication table "
},
{
  "id": "section-multiplication-table-3-4",
  "level": "2",
  "url": "section-multiplication-table.html#section-multiplication-table-3-4",
  "type": "Table",
  "number": "1.4.1",
  "title": "An example of a multiplication table",
  "body": " An example of a multiplication table                            "
},
{
  "id": "theorem-rearrangement",
  "level": "2",
  "url": "section-multiplication-table.html#theorem-rearrangement",
  "type": "Theorem",
  "number": "1.4.2",
  "title": "Rearrangement theorem.",
  "body": " Rearrangement theorem  Let be a finite group, and pick an element . Then contains each element of the group once and only once.  "
},
{
  "id": "section-multiplication-table-4-4",
  "level": "2",
  "url": "section-multiplication-table.html#section-multiplication-table-4-4",
  "type": "Proof",
  "number": "1.4.2.1",
  "title": "",
  "body": " Suppose that two elements of are equal: for . Then multiply by on the left to get . This is a contradiction, since . Thus all elements of must be distinct. Since , it follows that all elements of must appear once and only once in . Thus the sets and are identical up to reordering of elements, hence the name of the theorem.  "
},
{
  "id": "table-group2",
  "level": "2",
  "url": "section-multiplication-table.html#table-group2",
  "type": "Table",
  "number": "1.4.3",
  "title": "The multiplication table for the group of order 2",
  "body": " The multiplication table for the group of order 2                   "
},
{
  "id": "section-multiplication-table-5-5",
  "level": "2",
  "url": "section-multiplication-table.html#section-multiplication-table-5-5",
  "type": "Table",
  "number": "1.4.4",
  "title": "Constructing the multiplication table for the group of order 3",
  "body": " Constructing the multiplication table for the group of order 3                            "
},
{
  "id": "table-group3",
  "level": "2",
  "url": "section-multiplication-table.html#table-group3",
  "type": "Table",
  "number": "1.4.5",
  "title": "Multiplication table for the group of order 3",
  "body": " Multiplication table for the group of order 3                            "
},
{
  "id": "section-presentation",
  "level": "1",
  "url": "section-presentation.html",
  "type": "Section",
  "number": "1.5",
  "title": "Presentation",
  "body": " Presentation   You should be able to:   Describe a group in terms of its presentation.  Recall the general properties of the modular group.    If you have constructed the multiplication table for as an exercise, you have probably come to the realization that writing down multiplication tables becomes quite annoying rather quickly for higher order groups. There has to be a better way of encoding the abstract group structure of finite groups without having to write down the multiplication table each time. One such way is to write down the presentation of a group.  The idea is to specify a set of generators  of the group, which is a subset of elements of the group from which all other elements can be obtained by group multiplication, and the essential relations  that the generators satisfy. We write the presentation as . Without getting into too much detail, let me simply give a few examples of presentations.   , and  As a basic example, consider the group of two elements. Its presentation would be given as: Similarly, the cyclic group with elements would be written as: The direct product would be written as:     The modular group  As a more interesting example, let us look at the so-called modular group, which is important in various areas of physics, such as string theory and conformal field theory. Consider matrices with integer entries and such that . This group is denoted by , the special linear group of matrices with integer entries. If we also impose the identification in we end up with the group , the projective special linear group of matrices with integer entries, which is also known as the modular group . This group is important because it is the group of linear fractional transformations of the upper half of the complex plane, where it acts as: for with .  This group looks rather complicated, but in fact one can show that all such matrices can be obtained by repeatedly multiplying together two matrices: In terms of fractional linear transformations, what that means is that the general transformation can be obtained by repeatedly composing the two transformations: Moreover, it is clear that , where is the identity matrix (the identity element in the group), and one can check easily that as well. Thus we can write the presentation of as:    "
},
{
  "id": "section-presentation-2",
  "level": "2",
  "url": "section-presentation.html#section-presentation-2",
  "type": "Objectives",
  "number": "1.5",
  "title": "",
  "body": " You should be able to:   Describe a group in terms of its presentation.  Recall the general properties of the modular group.   "
},
{
  "id": "section-presentation-4",
  "level": "2",
  "url": "section-presentation.html#section-presentation-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "generators relations presentation "
},
{
  "id": "section-presentation-5",
  "level": "2",
  "url": "section-presentation.html#section-presentation-5",
  "type": "Example",
  "number": "1.5.1",
  "title": "<span class=\"process-math\">\\(\\mathbb{Z}_2\\text{,}\\)<\/span> <span class=\"process-math\">\\(\\mathbb{Z}_n\\)<\/span> and <span class=\"process-math\">\\(\\mathbb{Z}_2 \\times \\mathbb{Z}_2\\)<\/span>.",
  "body": " , and  As a basic example, consider the group of two elements. Its presentation would be given as: Similarly, the cyclic group with elements would be written as: The direct product would be written as:   "
},
{
  "id": "section-presentation-6",
  "level": "2",
  "url": "section-presentation.html#section-presentation-6",
  "type": "Example",
  "number": "1.5.2",
  "title": "The modular group.",
  "body": " The modular group  As a more interesting example, let us look at the so-called modular group, which is important in various areas of physics, such as string theory and conformal field theory. Consider matrices with integer entries and such that . This group is denoted by , the special linear group of matrices with integer entries. If we also impose the identification in we end up with the group , the projective special linear group of matrices with integer entries, which is also known as the modular group . This group is important because it is the group of linear fractional transformations of the upper half of the complex plane, where it acts as: for with .  This group looks rather complicated, but in fact one can show that all such matrices can be obtained by repeatedly multiplying together two matrices: In terms of fractional linear transformations, what that means is that the general transformation can be obtained by repeatedly composing the two transformations: Moreover, it is clear that , where is the identity matrix (the identity element in the group), and one can check easily that as well. Thus we can write the presentation of as:   "
},
{
  "id": "section-cosets",
  "level": "1",
  "url": "section-cosets.html",
  "type": "Section",
  "number": "1.6",
  "title": "Cosets",
  "body": " Cosets   You should be able to:   Determine the cosets of a subgroup of a finite group.  State and prove Lagrange's theorem.  Use Lagrange's theorem to rule out when a subset cannot be a subgroup of a group.     Definition  Now that we understand subgroups, we can talk about cosets. In fact we have already seen the idea of a coset when we stated the rearrangement theorem, but now instead of taking the whole group , we will consider subgroups .   Cosets  Let be a subgroup of , and pick an element . Then the set: is a right coset of . Similarly, the set is a left coset of . Cosets are generally not subgroups of ; they will be only if .    The cosets of  Consider the group represented as under multiplication. Consider the subgroup . Then the left cosets are: So there are really two distinct cosets, given by itself and the set . Since the group is abelian, the left cosets are the same as the right cosets. In general however left cosets and right cosets are not the same. We also notice that all elements of appear exactly once in the distinct cosets; as we will see, this is a general result.   Cosets will turn out to be very useful in physics. Often we need to deal with the fact that many different mathematical quantities give the same physical observable. For instance, the electromagnetic potential is not uniquely fixed; add to it the gradient of any function, and you get the same electric and magnetic fields. Similarly, in quantum mechanics, any two states in a Hilbert space that only differ by a phase give the same physical system. The way to deal with this kind of redundancy mathematically is to define equivalence classes of objects that give the same physics. It turns out that cosets are perfectly suited for that; under suitable conditions, we can see the cosets as being equivalence classes, hence from a physics point of view what we are often really interested in are the cosets of a given group, rather than the group itself.  Thus what we would like to see is whether we can upgrade the cosets to groups. It is clear from the definition that cosets of a subgroup are generally not subgroups of themselves. However, what we can do is look at the set of cosets all together; these in fact form a group, which will be called the quotient group. This will be the group of equivalence classes formed by the cosets, which is often the relevant group of objects that we are interested in physically. But we are jumping ahead of ourselves; we will come back to quotient groups shortly.    Cosets and Lagrange's theorem  Going back to cosets, the cool thing about them is that, given a subgroup, there is some sort of decomposition of a group into cosets of the subgroup, as you can see in the example above. This is because of the following simple Lemma:   Two cosets of a subgroup are either identical as sets or have no common elements.   This lemma will be important to make sense of cosets as equivalence classes, since two elements cannot be in two distinct but not identical equivalence classes.   Let be a subgroup of . Clearly, two cosets either have no common elements or have at least one common element. Let us show that if they have a common element, then they are identical.  Suppose that the left cosets generated by and , , have a common element, say for some and . Then , therefore . It thus follows that the left coset is in fact equal to itself as a set, since multiplying by an element of on the left is only rearranging terms (this is the statement of the Rearrangement Theorem for the subgroup ). Therefore as sets, and multiplying by on the left, we get , that is, the two cosets are identical as sets.  We conclude that left cosets are either identical as sets or contain no common elements. The same proof goes through for right cosets.   This lemma allows us to prove an important theorem about subgroups of finite groups, known as Lagrange's theorem:   Lagrange's theorem  The order of a subgroup of a finite group divides the order of , that is, divides .    First, since the identity element is in the subgroup , and to construct the cosets of we multiply by all elements of , we see that all elements of must appear in at least one coset of . But since two cosets are either identical as sets or have no common elements, it follows that all elements of must appear in exactly one distinct coset.  Furthermore, one can prove that all cosets have the same number of elements, which is equal to the order of the subgroup . Consider a coset for some . Suppose that two elements of the coset are identical, for some . Multiplying by on the left, we get , which is a contradiction. Therefore all elements of must be distinct, and hence the number of elements in is the same as the number of elements in .  Putting this together, we conclude that the distinct cosets are partitioning the group into non-intersecting bins of size equal to . It follows that the number of distinct cosets times must be equal to , that is, divides .    The index of a subgroup  The number of distinct cosets of a subgroup is called the index of the subgroup.   Lagrange's theorem is in fact quite powerful to rule out when a subset cannot be a subgroup of a finite group. For instance, Lagrange's theorem implies the following corollaries:   More than half implies abelian  If more than half of the elements of a finite group commute with each other, then the group is abelian.    Consider the subgroup generated by the elements that commute with each other. It is abelian, since its generators all commute with each other. But it contains more than half of the elements of the group, and hence, by Lagrange's theorem, it must be the whole group, i.e. the group is abelian.    Groups of prime order  All finite groups whose order is a prime number are cyclic, and have no proper subgroups.    By Lagrange's theorem, if a group has order given by a prime number, then its only subgroups must have either order one (the trivial subgroup) or the same order as the group itself (the group itself). Thus it cannot have proper subgroups. Moreover, if you pick any element , then it generates a cyclic subgroup . But since has no proper subgroups, then is either the trivial subgroup if is the identity element, or it is the whole group for any other element . That is, is a cyclic group, as it is equal to its non-trivial cyclic subgroups.    "
},
{
  "id": "section-cosets-2",
  "level": "2",
  "url": "section-cosets.html#section-cosets-2",
  "type": "Objectives",
  "number": "1.6",
  "title": "",
  "body": " You should be able to:   Determine the cosets of a subgroup of a finite group.  State and prove Lagrange's theorem.  Use Lagrange's theorem to rule out when a subset cannot be a subgroup of a group.   "
},
{
  "id": "section-cosets-3-3",
  "level": "2",
  "url": "section-cosets.html#section-cosets-3-3",
  "type": "Definition",
  "number": "1.6.1",
  "title": "Cosets.",
  "body": " Cosets  Let be a subgroup of , and pick an element . Then the set: is a right coset of . Similarly, the set is a left coset of . Cosets are generally not subgroups of ; they will be only if .  "
},
{
  "id": "section-cosets-3-4",
  "level": "2",
  "url": "section-cosets.html#section-cosets-3-4",
  "type": "Example",
  "number": "1.6.2",
  "title": "The cosets of <span class=\"process-math\">\\(\\mathbb{Z}_2 \\subset \\mathbb{Z}_4\\)<\/span>.",
  "body": " The cosets of  Consider the group represented as under multiplication. Consider the subgroup . Then the left cosets are: So there are really two distinct cosets, given by itself and the set . Since the group is abelian, the left cosets are the same as the right cosets. In general however left cosets and right cosets are not the same. We also notice that all elements of appear exactly once in the distinct cosets; as we will see, this is a general result.  "
},
{
  "id": "section-cosets-4-3",
  "level": "2",
  "url": "section-cosets.html#section-cosets-4-3",
  "type": "Lemma",
  "number": "1.6.3",
  "title": "",
  "body": " Two cosets of a subgroup are either identical as sets or have no common elements.  "
},
{
  "id": "section-cosets-4-5",
  "level": "2",
  "url": "section-cosets.html#section-cosets-4-5",
  "type": "Proof",
  "number": "1.6.2.1",
  "title": "",
  "body": " Let be a subgroup of . Clearly, two cosets either have no common elements or have at least one common element. Let us show that if they have a common element, then they are identical.  Suppose that the left cosets generated by and , , have a common element, say for some and . Then , therefore . It thus follows that the left coset is in fact equal to itself as a set, since multiplying by an element of on the left is only rearranging terms (this is the statement of the Rearrangement Theorem for the subgroup ). Therefore as sets, and multiplying by on the left, we get , that is, the two cosets are identical as sets.  We conclude that left cosets are either identical as sets or contain no common elements. The same proof goes through for right cosets.  "
},
{
  "id": "section-cosets-4-7",
  "level": "2",
  "url": "section-cosets.html#section-cosets-4-7",
  "type": "Theorem",
  "number": "1.6.4",
  "title": "Lagrange’s theorem.",
  "body": " Lagrange's theorem  The order of a subgroup of a finite group divides the order of , that is, divides .  "
},
{
  "id": "section-cosets-4-8",
  "level": "2",
  "url": "section-cosets.html#section-cosets-4-8",
  "type": "Proof",
  "number": "1.6.2.2",
  "title": "",
  "body": " First, since the identity element is in the subgroup , and to construct the cosets of we multiply by all elements of , we see that all elements of must appear in at least one coset of . But since two cosets are either identical as sets or have no common elements, it follows that all elements of must appear in exactly one distinct coset.  Furthermore, one can prove that all cosets have the same number of elements, which is equal to the order of the subgroup . Consider a coset for some . Suppose that two elements of the coset are identical, for some . Multiplying by on the left, we get , which is a contradiction. Therefore all elements of must be distinct, and hence the number of elements in is the same as the number of elements in .  Putting this together, we conclude that the distinct cosets are partitioning the group into non-intersecting bins of size equal to . It follows that the number of distinct cosets times must be equal to , that is, divides .  "
},
{
  "id": "section-cosets-4-9",
  "level": "2",
  "url": "section-cosets.html#section-cosets-4-9",
  "type": "Definition",
  "number": "1.6.5",
  "title": "The index of a subgroup.",
  "body": " The index of a subgroup  The number of distinct cosets of a subgroup is called the index of the subgroup.  "
},
{
  "id": "section-cosets-4-11",
  "level": "2",
  "url": "section-cosets.html#section-cosets-4-11",
  "type": "Corollary",
  "number": "1.6.6",
  "title": "More than half implies abelian.",
  "body": " More than half implies abelian  If more than half of the elements of a finite group commute with each other, then the group is abelian.  "
},
{
  "id": "section-cosets-4-12",
  "level": "2",
  "url": "section-cosets.html#section-cosets-4-12",
  "type": "Proof",
  "number": "1.6.2.3",
  "title": "",
  "body": " Consider the subgroup generated by the elements that commute with each other. It is abelian, since its generators all commute with each other. But it contains more than half of the elements of the group, and hence, by Lagrange's theorem, it must be the whole group, i.e. the group is abelian.  "
},
{
  "id": "section-cosets-4-13",
  "level": "2",
  "url": "section-cosets.html#section-cosets-4-13",
  "type": "Corollary",
  "number": "1.6.7",
  "title": "Groups of prime order.",
  "body": " Groups of prime order  All finite groups whose order is a prime number are cyclic, and have no proper subgroups.  "
},
{
  "id": "section-cosets-4-14",
  "level": "2",
  "url": "section-cosets.html#section-cosets-4-14",
  "type": "Proof",
  "number": "1.6.2.4",
  "title": "",
  "body": " By Lagrange's theorem, if a group has order given by a prime number, then its only subgroups must have either order one (the trivial subgroup) or the same order as the group itself (the group itself). Thus it cannot have proper subgroups. Moreover, if you pick any element , then it generates a cyclic subgroup . But since has no proper subgroups, then is either the trivial subgroup if is the identity element, or it is the whole group for any other element . That is, is a cyclic group, as it is equal to its non-trivial cyclic subgroups.  "
},
{
  "id": "section-conjugacy",
  "level": "1",
  "url": "section-conjugacy.html",
  "type": "Section",
  "number": "1.7",
  "title": "Conjugacy classes",
  "body": " Conjugacy classes   You should be able to:   Determine the conjugacy classes of a finite group.     Definition  We have already discussed briefly the idea of equivalence classes. Given a group , the idea is to define an equivalence relation, which we generally denote by , between elements of the group, which is reflexive ( ), symmetric (if then ) and transitive (if and then ). Once we have an equivalence relation, we can define equivalence classes, which are subsets of elements of the group that are equivalent according to .  There is a particularly interesting equivalence relation, known as conjugation, that partitions any finite group into equivalence classes, known as conjugacy classes.   Conjugacy classes  We say that two elements are conjugate if there exists an element such that . This is an example of an equivalence relation. Then we can form equivalence classes, that is, classes of elements of that are conjugate to each other. The set of all elements conjugate to one another is called a conjugacy class .   Conjugacy classes are composed of elements that somehow behave in a similar way. What similar means here depends on the context. As we will see, for the symmetric group , conjugacy classes will be comprised of permutations that have the same cycle structure. In the group of three-dimensional rotations , we can characterize rotations by specifying an axis of rotation and an angle of rotation. Then one can show that all rotations that have the same angle belong to the same conjugacy class.  As we will see, conjugacy classes are very useful in the study of groups, especially in representation theory.    Properties of conjugacy classes  It is clear that conjugacy classes are disjoint, since an element cannot be in two different conjugacy classes. So we can partition a group into its conjugacy classes.  It is also interesting to note that all elements in a given conjugacy class have the same order.   Order of an element of a group  We define the order of an element to be the smallest positive integer such that .   With this definition we can prove the following lemma:   All elements of a given conjugacy class have the same order.    Suppose that has order . If is conjugate to , that is for some , then It follows that , and hence the order of is .  To finish the proof, we need to argue that there cannot be a positive integer such that , so that the order of is precisely . Suppose that there is such an . Then Multiplying by on the left and on the right, we get that . But must be the smallest positive integer such that , therefore this is a contradiction. It follows that the order of is equal to .   We can also prove the following interesting result:   Each element in the centre of a group constitutes a conjugacy class by itself. And hence the identity is always a conjugacy class by itself, and for an abelian group , each element forms its own distinct class.    Let be an element of the centre of . Then for all , we have , and hence for all , , therefore the only element conjugate to is itself.  The two corollaries follow directly, since the identity is always an element of the centre of a group, and if is abelian, then .    "
},
{
  "id": "section-conjugacy-2",
  "level": "2",
  "url": "section-conjugacy.html#section-conjugacy-2",
  "type": "Objectives",
  "number": "1.7",
  "title": "",
  "body": " You should be able to:   Determine the conjugacy classes of a finite group.   "
},
{
  "id": "section-conjugacy-3-4",
  "level": "2",
  "url": "section-conjugacy.html#section-conjugacy-3-4",
  "type": "Definition",
  "number": "1.7.1",
  "title": "Conjugacy classes.",
  "body": " Conjugacy classes  We say that two elements are conjugate if there exists an element such that . This is an example of an equivalence relation. Then we can form equivalence classes, that is, classes of elements of that are conjugate to each other. The set of all elements conjugate to one another is called a conjugacy class .  "
},
{
  "id": "section-conjugacy-4-4",
  "level": "2",
  "url": "section-conjugacy.html#section-conjugacy-4-4",
  "type": "Definition",
  "number": "1.7.2",
  "title": "Order of an element of a group.",
  "body": " Order of an element of a group  We define the order of an element to be the smallest positive integer such that .  "
},
{
  "id": "section-conjugacy-4-6",
  "level": "2",
  "url": "section-conjugacy.html#section-conjugacy-4-6",
  "type": "Lemma",
  "number": "1.7.3",
  "title": "",
  "body": " All elements of a given conjugacy class have the same order.  "
},
{
  "id": "section-conjugacy-4-7",
  "level": "2",
  "url": "section-conjugacy.html#section-conjugacy-4-7",
  "type": "Proof",
  "number": "1.7.2.1",
  "title": "",
  "body": " Suppose that has order . If is conjugate to , that is for some , then It follows that , and hence the order of is .  To finish the proof, we need to argue that there cannot be a positive integer such that , so that the order of is precisely . Suppose that there is such an . Then Multiplying by on the left and on the right, we get that . But must be the smallest positive integer such that , therefore this is a contradiction. It follows that the order of is equal to .  "
},
{
  "id": "section-conjugacy-4-9",
  "level": "2",
  "url": "section-conjugacy.html#section-conjugacy-4-9",
  "type": "Lemma",
  "number": "1.7.4",
  "title": "",
  "body": " Each element in the centre of a group constitutes a conjugacy class by itself. And hence the identity is always a conjugacy class by itself, and for an abelian group , each element forms its own distinct class.  "
},
{
  "id": "section-conjugacy-4-10",
  "level": "2",
  "url": "section-conjugacy.html#section-conjugacy-4-10",
  "type": "Proof",
  "number": "1.7.2.2",
  "title": "",
  "body": " Let be an element of the centre of . Then for all , we have , and hence for all , , therefore the only element conjugate to is itself.  The two corollaries follow directly, since the identity is always an element of the centre of a group, and if is abelian, then .  "
},
{
  "id": "section-symmetric-group",
  "level": "1",
  "url": "section-symmetric-group.html",
  "type": "Section",
  "number": "1.8",
  "title": "The symmetric group <span class=\"process-math\">\\(S_n\\)<\/span>",
  "body": " The symmetric group   You should be able to:   Sketch the proof of Cayley's theorem.  Use standard notations (permutations, cycles) to describe elements of the symmetric group .  Calculate the parity of a permutation.  Describe conjugacy classes in in terms of cycle structures and integer partitions.     Many of the concepts that we just studied abstractly come alive when we study the symmetric group , which is the group of permutations of elements. Everything becomes clear and explicit, since we kind of all know intuitively how permutations work.    Cayley's theorem  But in fact studying the symmetric group is fundamental, because of what is known as Cayley's theorem , which basically states that any finite group of order is isomorphic (that is, identical as abstract groups) to a subgroup of the symmetric group . More precisely, the statement of Cayley's theorem is that is a subgroup of the group of permutations of the elements of , which is since has order . So from this point of view, studying symmetric groups and their subgroups basically means studying all finite groups.  Cayley's theorem is quite deep, since it says that we can realize any abstract finite group as a subgroup of a permutation group. In other words, it connects abstract group theory to the very concrete world of permutations. Isn't it cool? As we will see, Cayley's theorem gives an example of a nice representation which exists for all finite groups, and is called the regular representation .  Why is Cayley's theorem true? Without going through a formal proof, let us see how it goes. Consider the multiplication table of a finite group . The 'th row of the table is given by the elements . By the Rearrangement Theorem , this is the same set of elements as , but in a different order. Thus we can assign to the 'th row an element of the permutation group of elements, that is an element of , which acts as . As a result, to every element we can assign a permutation ; we have constructed a map from to a subgroup of , and one can show that this map is a group isomorphism. This is the essence of Cayley's theorem.   as a subgroup of  As an example, consider the group of three elements with multiplication table . We see that the map assigns to the element the identity permutation ; to it assigns the cyclic permutation in ; and to it assigns the cyclic permutation . Thus we have identified with the alternating subgroup consisting of even permutations.     Notation  Now let us study the symmetric group in more detail. First we introduce standard notation. An element of corresponds to a permutation of elements. It is customary to denote it by its action on the elements . For instance, the cyclic rotation of the elements, which takes 1 to 2, 2 to 3, etc., would be denoted by Generically, a permutation that takes to , to , and so on, would be denoted by   The symmetric group  As an example, consider . It has elements; the identity permutation ( ), three permutations corresponding to a single exchange of two elements ( ), and two permutations that permute the three elements ( ). In the notation introduced above, the six elements are To construct the multiplication table for , we need to multiply elements in , where by multiplication here we mean composition of permutations. For instance, the composition can be constructed as follows. Start with ; it takes . Then, combining with the action of , we get , , and , which is . Therefore, .  In fact, we see explicitly that is non-abelian. Consider . We obtain , and , which is . Therefore , hence .     Cycles  Since we are dealing with permutations of a set of elements, it is clear that after applying a given permutation a certain number of times, we will come back to the initial elements. In other words, consider for instance the element . A given permutation will take . Applying it again, we will get . After a number of applications, say , we will necessarily get back . The numbers , that are reached from by form what we call a cycle . More precisely:   Cycle  Let , and let be the smallest positive integer such that . Then the set of distinct elements is called a cycle of of length , or an -cycle generated by . We denote a given cycle by .  It is clear that a given permutation breaks up the set of elements into disjoint cycles. We can then denote the permutation by the cycle decomposition of that it implies.    The cycle structure of permutations in  Consider the permutation for as in the previous example. Start with . Then , , and . Thus decomposes into a single cycle of length . In cycle notation, we write . We could have written or as well; those are the same permutation. In this notation the numbers defining the cycles can be moved around cyclically without changing anything. Similarly, , which is the other permutation that exchanges the three elements, has cycle decomposition .  Consider instead the permutation . Start with . Then , and . Thus generates a -cycle given by . There is another cycle however. Start with . Then , hence generates a -cycle given by . Therefore, the set of three elements is broken up into two cycles by , that is . Similarly, we get , , and .   With the notion of cycles we can define permutations that are cyclic :   Cyclic permutations  If has a cycle of length and all other cycles of have only one element, then is called a cyclic permutation of length .    Cyclic permutations in  In the example of , we then have that and are cyclic permutations of length , while are cyclic permutations of length . Thus in all permutations are cyclic. But for instance in , we have the permutation , which is not cyclic.   A particularly useful type of cyclic permutation is of length two:   Transposition  A cyclic permutation of length (i.e. a permutation that only exchanges two elements) is called a transposition .    Transpositions in  To come back to , there are three transpositions, namely and .   Now that we understand cycles, we can easily compute composition of permutations. Given two permutations and , the composition can be computed easily by multiplying cycles .  This is easier understood in terms of an example. Consider the product of cycles in . To find the corresponding permutation, we consider each element of , and, starting from the far right of the product of cycles, we keep track of what the element becomes under the action of the cycles. In our case, consider first . The first two cycles on the right leave it invariant, while the last cycle sends it to . Thus . Consider . The first cycle sends it to , the second cycle then leaves invariant, and then the last cycle sends it to . Thus . Consider . Then we get . Consider . We get . Finally, for we get . The corresponding permutation is then: (A consistency check here is that each number to only appears once in the final result of the permutation, which must be the case.) Equivalently, we can write the resulting permutation in terms of its cycle structure, which is . Hence we get that This is how we multiply cycles.   Multiplication of cycles vs composition of permutations  Let us just show in an example that multiplication of cycles and composition of permutations are equivalent. Consider and in . Suppose that we want to compute the composition . The resulting permutation is easily calculated to be We claim that this is equivalent to the product of cycles . When we consider products of cycles, we can remove cycles of length , since they do not do anything in the product. So we want to compute . Under this product, we have , , , , , which is indeed the permutation above. In fact, a few minutes of thought will make it clear that the way we defined products of cycles is precisely equivalent to composition of the corresponding permutations.   A very interesting result for the symmetric group is that any permutation can in fact be written as the product of a number of transpositions. This is just saying that every permutation can be done in steps, where in each step we only exchange two objects. Let's see how it goes. We start by studying how a cycle can be written as a product of transpositions:   Decomposition of cycles into products of transpositions  An -cycle can be decomposed into the product of transpositions: Note however that the decomposition is not unique; in particular, since the square of any transposition is the identity, we could insert the square of any transposition in the product on the RHS without changing the end result.    The proof simply involves multiplying the transpositions on the RHS. Start with . Under the product of transpositions, we get . Consider : we get . Iterating, we get that for all , and . Thus the resulting permutation is the cyclic permutation of length that has cycle structure .    Parity  We define the parity of the cycle as being even if the number of transpositions in the decomposition is even, and odd if the number of transpositions is odd. Note that even though the decomposition is not unique, the parity of the decomposition is uniquely defined.   We can then apply these results to permutations themselves, not just to individual cycles. We obtain:   Decomposition of permutations into products of transpositions  Any permutation can be decomposed as a product of transpositions (and length cycles). The parity (even or odd, according to whether the decomposition has an even or odd number of transpositions) of the permutation is unique.   In fact, the parity of a permutation can be determined directly from its cycle structure, without having to work out its decomposition into transpositions, since each -cycle can always be decomposed into the product of transpositions.   Decomposition of a permutation in  As an example, consider the permutation in . Looking at the cycle structure, the -cycle is even (can be decomposed into two transpositions), the -cycle is of course odd (it is a transposition itself), and the -cycle does not contribute to the parity. Thus is odd, since . In fact, a decomposition is easy to find following . We get: Of course, this decomposition is not unique (for instance would also work), but its parity is uniquely defined.    The alternating group  The set of even permutations of elements is denoted by and is called the alternating group .   Clearly, is a subgroup of , since the product of two even permutations is even, it contains the identity, and the inverse of an even permutation is also even.    Conjugacy classes  Now let us study conjugacy classes of . Recall that conjugacy classes are defined as being subsets of elements that are conjugate to each other, where two elements are conjugate if for some .  The main result for is the following theorem:   Conjugacy classes and cycle structure  Two permutations in are conjugate if and only if they have the same cycle structure, meaning that they have the same number of cycles of equal length.   To clarify the notation, if we go back to , then the three permutations , and have the same cycle structure, hence are conjugate. The two permutations and are then also conjugate, and the identity permutation is of course only conjugate to itself. Thus there are three conjugacy classes in .   We will only show that conjugate permutations have the same cycle structure, and leave the other direction as an exercise. Consider two permutations . We want to check whether has the same cycle structure as . If and are given by the permutations: then it follows that since takes the element and sends it to . Thus we can see the permutation as applying to the symbols in the cycle decomposition of . The result will generally be different from , but its cycle structure will necessarily be the same.  The argument may become clearer with a simple example. Consider , and . The corresponding permutations are The conjugate permutation is then which has cycle structure . It is indeed the same cycle structure as . In fact, it could have been obtained directly by simply applying to the symbols in the cycle decomposition , which gives directly .   It follows from that all one has to do to find the conjugacy classes in is to construct the possible cycle structures. This in turn is equivalent to partitioning the set into disjoint subsets of various lengths. What we now show is that this problem can be reformulated into the problem of finding integer partitions of the positive integer .  Consider a permutation and its cycle decomposition. Let be the number of -cycles in its decomposition. We introduce a new notation which gives the cycle structure of the permutation (i.e. the number of cycles of each length): we write to denote that the cycle decomposition of has cycles of length , cycles of length , and so on.  The total number of elements in the cycle decomposition must of course be . This means that the sum . We can rewrite this sum as: We then introduce the notation , so that the sum above becomes It is also clear that , since , , and so on, and the are by definition non-negative integers.  The result of this combinatorial analysis is that the cycle structures of permutations in are in one-to-one correspondence with decreasing sequences of non-negative integers such that . Such a decreasing sequence of non-negative integers is called a partition of (we usually omit the 's that are zero).  To be precise, we only showed how the 's can be constructed out of the cycle structure, that is out of the 's. But it works the other way around as well. Given a partition of , that is a sequence of , then we define , with . then gives us the number of cycles of length in the cycle structure associated to the partition.   Conjugacy classes in and partitions  This construction will become clearer with an example. Let us construct the conjugacy classes in , corresponding to the different cycle structures in . This corresponds to different partitions of . The five distinct partitions of are easily found to be , , , and . What this tells us directly is that there are five distinct conjugacy classes in .  For fun, let us find out what kind of cycle structures these partitions correspond to. Consider first the partition , which means , . To get the cycle structure, we compute , . Thus the corresponding cycle structure consists of cycles of length . There is in fact a unique permutation of with this cycle structure, which is the identity permutation .  Consider the partition . We get , , . So the cycle structure consists of cycles of length , and one cycle of length . The corresponding permutations are transpositions, and there are of them in .  Consider the partition . We get , , . The cycle structure is two cycles of length . There are such permutations in .  Consider . We get , , and . The cycle structure is one cycle of length and one cycle of length , which corresponds to cyclic permutations of length . There are such permutations in .  Finally, , which gives , . The cycle structure is a single cycle of length , corresponding to a cyclic permutation of length . There are such permutations in .  The result is that there are five conjugacy classes in , corresponding to five possible cycle structures, corresponding to the five partitions of . Counting the number of elements in each conjugacy class, we end up with , which is indeed the order of .   For those of you who like combinatorics, it is also fun to count in general the number of permutations of of a given cycle structure. We will leave that as an exercise, but the result is the following. Consider a cycle structure with . The number of permutations in with this cycle structure is precisely: Let us check that this formula is consistent with what we wrote above in . Consider for instance the cycle structure given by one cycle of length and one cycle of length . The number of permutations with that cycle structure is , as written above. Similarly, the number of permutations with one cycle of length and two cycles of length is , and so on and so forth.   Note that partitions of an integer can be encoded diagrammatically into Young diagrams . A Young diagram is a finite collection of boxes arranged in left-justified rows, with the rows weakly decreasing (i.e., such that each row has the same or shorter length than the row right above it). It is then clear that Young diagrams with boxes contain precisely the same information as integer partitions of , with the integers in the partition given by the length of the rows of the Young diagram. Young diagrams are useful for studying representations of the symmetric group, in which case they are upgraded to Young tableaux .    "
},
{
  "id": "section-symmetric-group-2",
  "level": "2",
  "url": "section-symmetric-group.html#section-symmetric-group-2",
  "type": "Objectives",
  "number": "1.8",
  "title": "",
  "body": " You should be able to:   Sketch the proof of Cayley's theorem.  Use standard notations (permutations, cycles) to describe elements of the symmetric group .  Calculate the parity of a permutation.  Describe conjugacy classes in in terms of cycle structures and integer partitions.   "
},
{
  "id": "subsection-cayleys-theorem-2",
  "level": "2",
  "url": "section-symmetric-group.html#subsection-cayleys-theorem-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Cayley's theorem "
},
{
  "id": "subsection-cayleys-theorem-3",
  "level": "2",
  "url": "section-symmetric-group.html#subsection-cayleys-theorem-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "regular representation "
},
{
  "id": "subsection-cayleys-theorem-5",
  "level": "2",
  "url": "section-symmetric-group.html#subsection-cayleys-theorem-5",
  "type": "Example",
  "number": "1.8.1",
  "title": "<span class=\"process-math\">\\(\\mathbb{Z}_3\\)<\/span> as a subgroup of <span class=\"process-math\">\\(S_3\\)<\/span>.",
  "body": " as a subgroup of  As an example, consider the group of three elements with multiplication table . We see that the map assigns to the element the identity permutation ; to it assigns the cyclic permutation in ; and to it assigns the cyclic permutation . Thus we have identified with the alternating subgroup consisting of even permutations.  "
},
{
  "id": "section-symmetric-group-5-3",
  "level": "2",
  "url": "section-symmetric-group.html#section-symmetric-group-5-3",
  "type": "Example",
  "number": "1.8.2",
  "title": "The symmetric group <span class=\"process-math\">\\(S_3\\)<\/span>.",
  "body": "The symmetric group  As an example, consider . It has elements; the identity permutation ( ), three permutations corresponding to a single exchange of two elements ( ), and two permutations that permute the three elements ( ). In the notation introduced above, the six elements are To construct the multiplication table for , we need to multiply elements in , where by multiplication here we mean composition of permutations. For instance, the composition can be constructed as follows. Start with ; it takes . Then, combining with the action of , we get , , and , which is . Therefore, .  In fact, we see explicitly that is non-abelian. Consider . We obtain , and , which is . Therefore , hence .  "
},
{
  "id": "section-symmetric-group-6-3",
  "level": "2",
  "url": "section-symmetric-group.html#section-symmetric-group-6-3",
  "type": "Definition",
  "number": "1.8.3",
  "title": "Cycle.",
  "body": " Cycle  Let , and let be the smallest positive integer such that . Then the set of distinct elements is called a cycle of of length , or an -cycle generated by . We denote a given cycle by .  It is clear that a given permutation breaks up the set of elements into disjoint cycles. We can then denote the permutation by the cycle decomposition of that it implies.  "
},
{
  "id": "section-symmetric-group-6-4",
  "level": "2",
  "url": "section-symmetric-group.html#section-symmetric-group-6-4",
  "type": "Example",
  "number": "1.8.4",
  "title": "The cycle structure of permutations in <span class=\"process-math\">\\(S_3\\)<\/span>.",
  "body": " The cycle structure of permutations in  Consider the permutation for as in the previous example. Start with . Then , , and . Thus decomposes into a single cycle of length . In cycle notation, we write . We could have written or as well; those are the same permutation. In this notation the numbers defining the cycles can be moved around cyclically without changing anything. Similarly, , which is the other permutation that exchanges the three elements, has cycle decomposition .  Consider instead the permutation . Start with . Then , and . Thus generates a -cycle given by . There is another cycle however. Start with . Then , hence generates a -cycle given by . Therefore, the set of three elements is broken up into two cycles by , that is . Similarly, we get , , and .  "
},
{
  "id": "section-symmetric-group-6-6",
  "level": "2",
  "url": "section-symmetric-group.html#section-symmetric-group-6-6",
  "type": "Definition",
  "number": "1.8.5",
  "title": "Cyclic permutations.",
  "body": " Cyclic permutations  If has a cycle of length and all other cycles of have only one element, then is called a cyclic permutation of length .  "
},
{
  "id": "section-symmetric-group-6-7",
  "level": "2",
  "url": "section-symmetric-group.html#section-symmetric-group-6-7",
  "type": "Example",
  "number": "1.8.6",
  "title": "Cyclic permutations in <span class=\"process-math\">\\(S_3\\)<\/span>.",
  "body": " Cyclic permutations in  In the example of , we then have that and are cyclic permutations of length , while are cyclic permutations of length . Thus in all permutations are cyclic. But for instance in , we have the permutation , which is not cyclic.  "
},
{
  "id": "section-symmetric-group-6-9",
  "level": "2",
  "url": "section-symmetric-group.html#section-symmetric-group-6-9",
  "type": "Definition",
  "number": "1.8.7",
  "title": "Transposition.",
  "body": " Transposition  A cyclic permutation of length (i.e. a permutation that only exchanges two elements) is called a transposition .  "
},
{
  "id": "section-symmetric-group-6-10",
  "level": "2",
  "url": "section-symmetric-group.html#section-symmetric-group-6-10",
  "type": "Example",
  "number": "1.8.8",
  "title": "Transpositions in <span class=\"process-math\">\\(S_3\\)<\/span>.",
  "body": " Transpositions in  To come back to , there are three transpositions, namely and .  "
},
{
  "id": "section-symmetric-group-6-13",
  "level": "2",
  "url": "section-symmetric-group.html#section-symmetric-group-6-13",
  "type": "Example",
  "number": "1.8.9",
  "title": "Multiplication of cycles vs composition of permutations.",
  "body": " Multiplication of cycles vs composition of permutations  Let us just show in an example that multiplication of cycles and composition of permutations are equivalent. Consider and in . Suppose that we want to compute the composition . The resulting permutation is easily calculated to be We claim that this is equivalent to the product of cycles . When we consider products of cycles, we can remove cycles of length , since they do not do anything in the product. So we want to compute . Under this product, we have , , , , , which is indeed the permutation above. In fact, a few minutes of thought will make it clear that the way we defined products of cycles is precisely equivalent to composition of the corresponding permutations.  "
},
{
  "id": "proposition-cycle-decomposition",
  "level": "2",
  "url": "section-symmetric-group.html#proposition-cycle-decomposition",
  "type": "Proposition",
  "number": "1.8.10",
  "title": "Decomposition of cycles into products of transpositions.",
  "body": " Decomposition of cycles into products of transpositions  An -cycle can be decomposed into the product of transpositions: Note however that the decomposition is not unique; in particular, since the square of any transposition is the identity, we could insert the square of any transposition in the product on the RHS without changing the end result.  "
},
{
  "id": "section-symmetric-group-6-16",
  "level": "2",
  "url": "section-symmetric-group.html#section-symmetric-group-6-16",
  "type": "Proof",
  "number": "1.8.3.1",
  "title": "",
  "body": " The proof simply involves multiplying the transpositions on the RHS. Start with . Under the product of transpositions, we get . Consider : we get . Iterating, we get that for all , and . Thus the resulting permutation is the cyclic permutation of length that has cycle structure .  "
},
{
  "id": "section-symmetric-group-6-17",
  "level": "2",
  "url": "section-symmetric-group.html#section-symmetric-group-6-17",
  "type": "Definition",
  "number": "1.8.11",
  "title": "Parity.",
  "body": " Parity  We define the parity of the cycle as being even if the number of transpositions in the decomposition is even, and odd if the number of transpositions is odd. Note that even though the decomposition is not unique, the parity of the decomposition is uniquely defined.  "
},
{
  "id": "section-symmetric-group-6-19",
  "level": "2",
  "url": "section-symmetric-group.html#section-symmetric-group-6-19",
  "type": "Proposition",
  "number": "1.8.12",
  "title": "Decomposition of permutations into products of transpositions.",
  "body": " Decomposition of permutations into products of transpositions  Any permutation can be decomposed as a product of transpositions (and length cycles). The parity (even or odd, according to whether the decomposition has an even or odd number of transpositions) of the permutation is unique.  "
},
{
  "id": "section-symmetric-group-6-21",
  "level": "2",
  "url": "section-symmetric-group.html#section-symmetric-group-6-21",
  "type": "Example",
  "number": "1.8.13",
  "title": "Decomposition of a permutation in <span class=\"process-math\">\\(S_6\\)<\/span>.",
  "body": " Decomposition of a permutation in  As an example, consider the permutation in . Looking at the cycle structure, the -cycle is even (can be decomposed into two transpositions), the -cycle is of course odd (it is a transposition itself), and the -cycle does not contribute to the parity. Thus is odd, since . In fact, a decomposition is easy to find following . We get: Of course, this decomposition is not unique (for instance would also work), but its parity is uniquely defined.  "
},
{
  "id": "definition-alternating-group",
  "level": "2",
  "url": "section-symmetric-group.html#definition-alternating-group",
  "type": "Definition",
  "number": "1.8.14",
  "title": "The alternating group.",
  "body": " The alternating group  The set of even permutations of elements is denoted by and is called the alternating group .  "
},
{
  "id": "theorem-conj-cycle",
  "level": "2",
  "url": "section-symmetric-group.html#theorem-conj-cycle",
  "type": "Theorem",
  "number": "1.8.15",
  "title": "Conjugacy classes and cycle structure.",
  "body": " Conjugacy classes and cycle structure  Two permutations in are conjugate if and only if they have the same cycle structure, meaning that they have the same number of cycles of equal length.  "
},
{
  "id": "section-symmetric-group-7-6",
  "level": "2",
  "url": "section-symmetric-group.html#section-symmetric-group-7-6",
  "type": "Proof",
  "number": "1.8.4.1",
  "title": "",
  "body": " We will only show that conjugate permutations have the same cycle structure, and leave the other direction as an exercise. Consider two permutations . We want to check whether has the same cycle structure as . If and are given by the permutations: then it follows that since takes the element and sends it to . Thus we can see the permutation as applying to the symbols in the cycle decomposition of . The result will generally be different from , but its cycle structure will necessarily be the same.  The argument may become clearer with a simple example. Consider , and . The corresponding permutations are The conjugate permutation is then which has cycle structure . It is indeed the same cycle structure as . In fact, it could have been obtained directly by simply applying to the symbols in the cycle decomposition , which gives directly .  "
},
{
  "id": "section-symmetric-group-7-10",
  "level": "2",
  "url": "section-symmetric-group.html#section-symmetric-group-7-10",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "partition of "
},
{
  "id": "section-symmetric-group-7-12",
  "level": "2",
  "url": "section-symmetric-group.html#section-symmetric-group-7-12",
  "type": "Example",
  "number": "1.8.16",
  "title": "Conjugacy classes in <span class=\"process-math\">\\(S_4\\)<\/span> and partitions.",
  "body": " Conjugacy classes in and partitions  This construction will become clearer with an example. Let us construct the conjugacy classes in , corresponding to the different cycle structures in . This corresponds to different partitions of . The five distinct partitions of are easily found to be , , , and . What this tells us directly is that there are five distinct conjugacy classes in .  For fun, let us find out what kind of cycle structures these partitions correspond to. Consider first the partition , which means , . To get the cycle structure, we compute , . Thus the corresponding cycle structure consists of cycles of length . There is in fact a unique permutation of with this cycle structure, which is the identity permutation .  Consider the partition . We get , , . So the cycle structure consists of cycles of length , and one cycle of length . The corresponding permutations are transpositions, and there are of them in .  Consider the partition . We get , , . The cycle structure is two cycles of length . There are such permutations in .  Consider . We get , , and . The cycle structure is one cycle of length and one cycle of length , which corresponds to cyclic permutations of length . There are such permutations in .  Finally, , which gives , . The cycle structure is a single cycle of length , corresponding to a cyclic permutation of length . There are such permutations in .  The result is that there are five conjugacy classes in , corresponding to five possible cycle structures, corresponding to the five partitions of . Counting the number of elements in each conjugacy class, we end up with , which is indeed the order of .  "
},
{
  "id": "section-symmetric-group-7-14",
  "level": "2",
  "url": "section-symmetric-group.html#section-symmetric-group-7-14",
  "type": "Remark",
  "number": "1.8.17",
  "title": "",
  "body": " Note that partitions of an integer can be encoded diagrammatically into Young diagrams . A Young diagram is a finite collection of boxes arranged in left-justified rows, with the rows weakly decreasing (i.e., such that each row has the same or shorter length than the row right above it). It is then clear that Young diagrams with boxes contain precisely the same information as integer partitions of , with the integers in the partition given by the length of the rows of the Young diagram. Young diagrams are useful for studying representations of the symmetric group, in which case they are upgraded to Young tableaux .  "
},
{
  "id": "section-normal",
  "level": "1",
  "url": "section-normal.html",
  "type": "Section",
  "number": "1.9",
  "title": "Normal subgroups",
  "body": " Normal subgroups   You should be able to:   Prove whether a given subgroup is normal or not.  Recall the definition of simple groups.    Let us go back to the idea of cosets. We know that the cosets are not subgroups of , except for the one that includes the identity element. What we want to do now is define a group structure on the set of cosets . That is, the elements of the new group will be the cosets themselves.  To get a group structure, given two cosets, we want to be able to multiply them .   Product of subsets  Given any two subsets and of , we define the product of and as being the subset That is, we multiply each element of with each element of .   Now we want to give the set of cosets a group structure under this operation of multiplication of cosets. It turns out that this is only possible if the left cosets of are equal to its right cosets. Or, equivalently, if all elements conjugate to elements of are also in . So we give such subgroups a special name:   Normal subgroups  A subgroup of is called normal if for all . Equivalently, it is normal if (as sets) for all . Such subgroups are also called self-conjugate , since given any element , all its conjugate elements are also in .   In fact, a subgroup is normal if and only if for all , all the elements conjugate to are also in . That is, for all . This may seem like a slightly weaker condition than for all , but in fact the latter is implied by the former for any group, as one can prove. Therefore, to prove that a subgroup is normal, it is sufficient to show that all elements conjugate to elements of are also in , which is often taken as the definition of a normal subgroup.   Prove that for all implies that for all .    A normal subgroup is the union of conjugacy classes  A subgroup is normal if and only if it is the union of conjugacy classes.    This is also rather clear. Suppose is normal. Pick an . Then, for any , , and hence the conjugacy class of is included in . Since this must be true for all , we conclude that is the union of the conjugacy classes of elements in .  Conversely, if is the union of conjugacy classes, then we know that the elements conjugate to any element in are also in , and hence is normal.   This gives another way of proving that a subgroup is normal: it will be if and only if it does not break conjugacy classes , i.e. is the union of conjugacy classes.  Before we study examples of normal subgroups, let us introduce one more piece of jargon:   Simple groups  A group that does not have proper normal subgroups is called simple .   Simple, isn't it? All right, let us now look at some examples!   The alternating group is a normal subgroup of the symmetric group  Let us show explicitly that the alternating group is a normal subgroup of . Recall from that consists of the even permutations and . To show that it is normal, one could show that all left and right cosets agree. But let us avoid such lengthy calculations and simply argue that the elements of must be in for all . So what we need to show is that all permutations in are even, in which case they are in . Assume that is even. If is even, then is certainly even. If is odd, then is also odd, and hence is even. Therefore is a normal subgroup. In fact, this argument works for all alternating subgroups , which are all normal.    Subgroups of abelian groups are always normal  All subgroups of abelian groups are necessarily normal, since for all and . Equivalently, each element in an abelian group constitutes a conjugacy class by itself, and hence all subgroups are unions of conjugacy classes. Thus all subgroups are normal. As an example, the group under multiplication is a normal subgroup of .    The centre of a group is normal  The centre of a group is always normal. Indeed, for all and , we have , since must commute with all elements of . Equivalently, each element in the centre of a group constitutes a conjugacy class by itself, and hence the centre of a group is always a union of conjugacy classes. Therefore it is normal.    Normal subgroups of a direct product  Given a direct product , the subgroups and are normal. Indeed, it is easy to check that these subgroups are self-conjugate.    A normal subgroup of the Rubik's cube group  Another interesting example of a normal subgroup is the subgroup of the Rubik's cube group consisting of all moves that leave the position of every block fixed but can change the orientation of the blocks. Why is it normal? Well, if you first do an arbitrary move, then do a move in which only changes the orientation of the blocks, and then undo the first move, you will end up with all the blocks in their original position, but with their orientation potentially changed. In other words, you will end up with an element of . Therefore we conclude that is a self-conjugate subgroup.   "
},
{
  "id": "section-normal-2",
  "level": "2",
  "url": "section-normal.html#section-normal-2",
  "type": "Objectives",
  "number": "1.9",
  "title": "",
  "body": " You should be able to:   Prove whether a given subgroup is normal or not.  Recall the definition of simple groups.   "
},
{
  "id": "definition-product-subsets",
  "level": "2",
  "url": "section-normal.html#definition-product-subsets",
  "type": "Definition",
  "number": "1.9.1",
  "title": "Product of subsets.",
  "body": " Product of subsets  Given any two subsets and of , we define the product of and as being the subset That is, we multiply each element of with each element of .  "
},
{
  "id": "definition-normal-group",
  "level": "2",
  "url": "section-normal.html#definition-normal-group",
  "type": "Definition",
  "number": "1.9.2",
  "title": "Normal subgroups.",
  "body": " Normal subgroups  A subgroup of is called normal if for all . Equivalently, it is normal if (as sets) for all . Such subgroups are also called self-conjugate , since given any element , all its conjugate elements are also in .  "
},
{
  "id": "section-normal-9",
  "level": "2",
  "url": "section-normal.html#section-normal-9",
  "type": "Checkpoint",
  "number": "1.9.3",
  "title": "",
  "body": " Prove that for all implies that for all .  "
},
{
  "id": "section-normal-10",
  "level": "2",
  "url": "section-normal.html#section-normal-10",
  "type": "Lemma",
  "number": "1.9.4",
  "title": "A normal subgroup is the union of conjugacy classes.",
  "body": " A normal subgroup is the union of conjugacy classes  A subgroup is normal if and only if it is the union of conjugacy classes.  "
},
{
  "id": "section-normal-11",
  "level": "2",
  "url": "section-normal.html#section-normal-11",
  "type": "Proof",
  "number": "1.9.1",
  "title": "",
  "body": " This is also rather clear. Suppose is normal. Pick an . Then, for any , , and hence the conjugacy class of is included in . Since this must be true for all , we conclude that is the union of the conjugacy classes of elements in .  Conversely, if is the union of conjugacy classes, then we know that the elements conjugate to any element in are also in , and hence is normal.  "
},
{
  "id": "definition-simple-group",
  "level": "2",
  "url": "section-normal.html#definition-simple-group",
  "type": "Definition",
  "number": "1.9.5",
  "title": "Simple groups.",
  "body": " Simple groups  A group that does not have proper normal subgroups is called simple .  "
},
{
  "id": "section-normal-16",
  "level": "2",
  "url": "section-normal.html#section-normal-16",
  "type": "Example",
  "number": "1.9.6",
  "title": "The alternating group is a normal subgroup of the symmetric group.",
  "body": " The alternating group is a normal subgroup of the symmetric group  Let us show explicitly that the alternating group is a normal subgroup of . Recall from that consists of the even permutations and . To show that it is normal, one could show that all left and right cosets agree. But let us avoid such lengthy calculations and simply argue that the elements of must be in for all . So what we need to show is that all permutations in are even, in which case they are in . Assume that is even. If is even, then is certainly even. If is odd, then is also odd, and hence is even. Therefore is a normal subgroup. In fact, this argument works for all alternating subgroups , which are all normal.  "
},
{
  "id": "section-normal-17",
  "level": "2",
  "url": "section-normal.html#section-normal-17",
  "type": "Example",
  "number": "1.9.7",
  "title": "Subgroups of abelian groups are always normal.",
  "body": " Subgroups of abelian groups are always normal  All subgroups of abelian groups are necessarily normal, since for all and . Equivalently, each element in an abelian group constitutes a conjugacy class by itself, and hence all subgroups are unions of conjugacy classes. Thus all subgroups are normal. As an example, the group under multiplication is a normal subgroup of .  "
},
{
  "id": "section-normal-18",
  "level": "2",
  "url": "section-normal.html#section-normal-18",
  "type": "Example",
  "number": "1.9.8",
  "title": "The centre of a group is normal.",
  "body": " The centre of a group is normal  The centre of a group is always normal. Indeed, for all and , we have , since must commute with all elements of . Equivalently, each element in the centre of a group constitutes a conjugacy class by itself, and hence the centre of a group is always a union of conjugacy classes. Therefore it is normal.  "
},
{
  "id": "section-normal-19",
  "level": "2",
  "url": "section-normal.html#section-normal-19",
  "type": "Example",
  "number": "1.9.9",
  "title": "Normal subgroups of a direct product.",
  "body": " Normal subgroups of a direct product  Given a direct product , the subgroups and are normal. Indeed, it is easy to check that these subgroups are self-conjugate.  "
},
{
  "id": "section-normal-20",
  "level": "2",
  "url": "section-normal.html#section-normal-20",
  "type": "Example",
  "number": "1.9.10",
  "title": "A normal subgroup of the Rubik’s cube group.",
  "body": " A normal subgroup of the Rubik's cube group  Another interesting example of a normal subgroup is the subgroup of the Rubik's cube group consisting of all moves that leave the position of every block fixed but can change the orientation of the blocks. Why is it normal? Well, if you first do an arbitrary move, then do a move in which only changes the orientation of the blocks, and then undo the first move, you will end up with all the blocks in their original position, but with their orientation potentially changed. In other words, you will end up with an element of . Therefore we conclude that is a self-conjugate subgroup.  "
},
{
  "id": "section-quotient",
  "level": "1",
  "url": "section-quotient.html",
  "type": "Section",
  "number": "1.10",
  "title": "Quotient groups",
  "body": " Quotient groups   You should be able to:   Given a normal subgroup of a group , construct the quotient group .    By definition, for normal subgroups left and right cosets agree, so we can talk about cosets without specifying left or right. Given a normal subgroup , we can then define a group structure on the set of cosets. This is called the quotient group:   Quotient groups  If is a normal subgroup of , then the collection of all distinct cosets of , denoted by , is a group (with the operation being product of subsets defined in ), called the quotient group of by . The order of the quotient group is the number of distinct cosets, which is given by , also called the index of the subgroup .    Consider the collection of all distinct cosets of in , which we denote by . We want to give it a group structure. We define group multiplication as being the multiplication of sets defined in . Let us first show that the multiplication of two cosets yields another coset. Consider the left cosets and for . Elements of have the form for . Since is normal, we know that there exists an such that . Thus we can write , which is an element of the coset . Hence multiplication of sets defines a group operation .  Then we can prove that this operation defines a group structure. The identity element is the coset . For any , the inverse of is the coset , since . Associativity is also clear:     The reason for this construction to be called a quotient group comes from division of integers. Suppose you consider . You can understand this calculation of the quotient as taking 12 objects, and dividing them into disjoint classes of 4 objects; the result is 3 disjoint classes. Here we are doing the same thing, but instead of only talking about the number of things in a set, we have a group structure, so we start with a group, partition the set into subsets, and equip the resulting partition with the structure of a group.    Trivial examples  Note that the quotient group is clearly isomorphic to the trivial group (since it has only one element, which is the identity); and is isomorphic to , since the cosets of the subgroup are just the elements of themselves.    The parity quotient group for permutations  Consider the normal subgroup . Using the notation of , there are two cosets, consisting of the even permutations and the odd permutations , so the order of the quotient group is 2. We know that there is only one abstract group of order 2, with multiplication table given in , and using the group operation on cosets we can check that indeed, , , since composing two even permutations or two odd permutations gives an even permutation, while composing an odd and an even permutation gives an odd permutation.    Finite cyclic groups as quotients  A fundamental example of quotient groups is the construction of finite cyclic groups as quotients. Start with the integers under addition. Let be the subgroup of multiples of the positive integer . Since is abelian, is necessarily normal. We then construct the quotient group . What do elements of look like? Consider any integer . Recalling that the group operation here is addition, the coset generated by the integer is , that is plus multiples of . Since any two and that differ by a multiple of generate the same coset, we see that there are exactly disjoint cosets , generated by . It follows that the quotient is a finite group of order . The product of cosets (in the sense of ) is given by where .  The group is often denoted by , and we can write its elements simply as , each of which represents the corresponding coset, with the understanding that the group operation on is addition modulo . This group is of course finite of order and cyclic; it is generated by 1 (the other elements are just the powers of 1 , with power here meaning repeated application of the operation of addition, i.e. , , etc.). In fact, it can be shown that every cyclic group of order is isomorphic to , so it is of crucial importance. This is also why we can use the same notation as we used for the group of roots of unity; those are the same abstract groups.    as a quotient group  Another interesting example is constructed similarly. Start with the real numbers , and consider the normal subgroup consisting of integers . The cosets have the form for . It is clear that two and that are related by the addition of an integer generate the same cosets, hence the cosets are indexed by . The quotient group is the group of these cosets, with operation given by adding the cosets , with being understood as addition such that if the result is greater than or equal to one, then we subtract one so that the result is always in .  Let us now argue that is isomorphic to the group of complex numbers of absolute value 1 under multiplication, also called . Consider the mapping given by . Under this mapping, the group operation on cosets (addition of numbers) is mapped to multiplication of complex numbers. We have not defined group homomorphisms and isomorphisms yet (we will revisit this example in ), but this mapping is an isomorphism, as it is a bijection, and it preserves the group structure. Thus we can think of and as being the same abstract group. Further, from the point of view of complex numbers of absolute value 1, we can understand as an angle, and we see that is isomorphic to the group of rotations in the complex plane ( ). The group operation on , multiplication of exponentials, is then mapped to composition of rotations in . All in all, we obtain that the quotient group is the same abstract group as the group of two-dimensional rotations !   "
},
{
  "id": "section-quotient-2",
  "level": "2",
  "url": "section-quotient.html#section-quotient-2",
  "type": "Objectives",
  "number": "1.10",
  "title": "",
  "body": " You should be able to:   Given a normal subgroup of a group , construct the quotient group .   "
},
{
  "id": "section-quotient-4",
  "level": "2",
  "url": "section-quotient.html#section-quotient-4",
  "type": "Theorem",
  "number": "1.10.1",
  "title": "Quotient groups.",
  "body": " Quotient groups  If is a normal subgroup of , then the collection of all distinct cosets of , denoted by , is a group (with the operation being product of subsets defined in ), called the quotient group of by . The order of the quotient group is the number of distinct cosets, which is given by , also called the index of the subgroup .  "
},
{
  "id": "section-quotient-5",
  "level": "2",
  "url": "section-quotient.html#section-quotient-5",
  "type": "Proof",
  "number": "1.10.1",
  "title": "",
  "body": " Consider the collection of all distinct cosets of in , which we denote by . We want to give it a group structure. We define group multiplication as being the multiplication of sets defined in . Let us first show that the multiplication of two cosets yields another coset. Consider the left cosets and for . Elements of have the form for . Since is normal, we know that there exists an such that . Thus we can write , which is an element of the coset . Hence multiplication of sets defines a group operation .  Then we can prove that this operation defines a group structure. The identity element is the coset . For any , the inverse of is the coset , since . Associativity is also clear:   "
},
{
  "id": "section-quotient-6",
  "level": "2",
  "url": "section-quotient.html#section-quotient-6",
  "type": "Remark",
  "number": "1.10.2",
  "title": "",
  "body": " The reason for this construction to be called a quotient group comes from division of integers. Suppose you consider . You can understand this calculation of the quotient as taking 12 objects, and dividing them into disjoint classes of 4 objects; the result is 3 disjoint classes. Here we are doing the same thing, but instead of only talking about the number of things in a set, we have a group structure, so we start with a group, partition the set into subsets, and equip the resulting partition with the structure of a group.  "
},
{
  "id": "section-quotient-7",
  "level": "2",
  "url": "section-quotient.html#section-quotient-7",
  "type": "Example",
  "number": "1.10.3",
  "title": "Trivial examples.",
  "body": " Trivial examples  Note that the quotient group is clearly isomorphic to the trivial group (since it has only one element, which is the identity); and is isomorphic to , since the cosets of the subgroup are just the elements of themselves.  "
},
{
  "id": "section-quotient-8",
  "level": "2",
  "url": "section-quotient.html#section-quotient-8",
  "type": "Example",
  "number": "1.10.4",
  "title": "The parity quotient group for permutations.",
  "body": " The parity quotient group for permutations  Consider the normal subgroup . Using the notation of , there are two cosets, consisting of the even permutations and the odd permutations , so the order of the quotient group is 2. We know that there is only one abstract group of order 2, with multiplication table given in , and using the group operation on cosets we can check that indeed, , , since composing two even permutations or two odd permutations gives an even permutation, while composing an odd and an even permutation gives an odd permutation.  "
},
{
  "id": "section-quotient-9",
  "level": "2",
  "url": "section-quotient.html#section-quotient-9",
  "type": "Example",
  "number": "1.10.5",
  "title": "Finite cyclic groups as quotients.",
  "body": " Finite cyclic groups as quotients  A fundamental example of quotient groups is the construction of finite cyclic groups as quotients. Start with the integers under addition. Let be the subgroup of multiples of the positive integer . Since is abelian, is necessarily normal. We then construct the quotient group . What do elements of look like? Consider any integer . Recalling that the group operation here is addition, the coset generated by the integer is , that is plus multiples of . Since any two and that differ by a multiple of generate the same coset, we see that there are exactly disjoint cosets , generated by . It follows that the quotient is a finite group of order . The product of cosets (in the sense of ) is given by where .  The group is often denoted by , and we can write its elements simply as , each of which represents the corresponding coset, with the understanding that the group operation on is addition modulo . This group is of course finite of order and cyclic; it is generated by 1 (the other elements are just the powers of 1 , with power here meaning repeated application of the operation of addition, i.e. , , etc.). In fact, it can be shown that every cyclic group of order is isomorphic to , so it is of crucial importance. This is also why we can use the same notation as we used for the group of roots of unity; those are the same abstract groups.  "
},
{
  "id": "example-so2-quotient",
  "level": "2",
  "url": "section-quotient.html#example-so2-quotient",
  "type": "Example",
  "number": "1.10.6",
  "title": "<span class=\"process-math\">\\(SO(2)\\)<\/span> as a quotient group.",
  "body": " as a quotient group  Another interesting example is constructed similarly. Start with the real numbers , and consider the normal subgroup consisting of integers . The cosets have the form for . It is clear that two and that are related by the addition of an integer generate the same cosets, hence the cosets are indexed by . The quotient group is the group of these cosets, with operation given by adding the cosets , with being understood as addition such that if the result is greater than or equal to one, then we subtract one so that the result is always in .  Let us now argue that is isomorphic to the group of complex numbers of absolute value 1 under multiplication, also called . Consider the mapping given by . Under this mapping, the group operation on cosets (addition of numbers) is mapped to multiplication of complex numbers. We have not defined group homomorphisms and isomorphisms yet (we will revisit this example in ), but this mapping is an isomorphism, as it is a bijection, and it preserves the group structure. Thus we can think of and as being the same abstract group. Further, from the point of view of complex numbers of absolute value 1, we can understand as an angle, and we see that is isomorphic to the group of rotations in the complex plane ( ). The group operation on , multiplication of exponentials, is then mapped to composition of rotations in . All in all, we obtain that the quotient group is the same abstract group as the group of two-dimensional rotations !  "
},
{
  "id": "section-homomorphism",
  "level": "1",
  "url": "section-homomorphism.html",
  "type": "Section",
  "number": "1.11",
  "title": "Homomorphisms and isomorphisms",
  "body": " Homomorphisms and isomorphisms   You should be able to:   Show when a given mapping between groups is a group homomorphism, isomorphism and automorphism.  Find the kernel of a group homomorphism.  Use the first isomorphism theorem to show that a given subgroup is normal.     Let us define what we mean more precisely when we say that two groups are the same as abstract groups. We want to define the notion of isomorphisms for groups. But to start we define homomorphisms. In a few words, those are maps between groups that preserve the group structure. Isomorphisms are then defined as homomorphisms that are bijective.    Definitions and examples   Group homomorphism  Let and be groups, with corresponding group operations denoted by and respectively. A group homomorphism  is a map that preserves the group structure, that is    In other words, a group homomorphism is a map between sets that is consistent with their group structures.   Trivial homomorphism  The most simple example of a homomorphism is called the trivial homomorphism . Take any group , and let be the group consisting of a single element . Then the trivial homomorphism is given by the mapping for all , which trivially preserves the group structure. For any with order , it is of course not an isomorphism, since the mapping is not one-to-one (all elements of are mapped into ).   While a group homomorphism is a mapping between groups that is consistent with their group structures, in general it may lose information , if many group elements are mapped to the same group element. This is clear by looking at the trivial group homomorphism, which maps all groups to the trivial group with a single element. So we want to define a group isomorphism as a homomorphism that preserves all information about the group .   Group isomorphism and automorphism  An isomorphism is a group homomorphism that is bijective. We say that two groups are isomorphic , denoted by , if there is an isomorphism . An isomorphism of a group into itself is called an automorphism .    The exponential map  An interesting example of an isomorphism is given by the exponential map, . The notation denotes the group of real numbers under addition, while denotes the group of positive real numbers under multiplication. The mapping takes any real number and outputs its exponential, which is a positive real number. This mapping preserves the group structure (the operation in the first group is addition, while in the second group it is multiplication). What this means is that the exponential of the sum of two real numbers should be equal to the product of the exponential of these real numbers. Indeed: Thus is a group homomorphism. Moreover, from standard properties of the real exponential it is easy to see that the homomorphism is bijective, thus it is an isomorphism.    and  A similar example was studied in the previous section (see ). We considered the quotient group , and defined a mapping by . As in the previous example, it follows from properties of the exponential that this mapping preserves the group structure (being coset multiplication in and multiplication of exponentials in ), and hence it is a group homomorphism. Moreover, one can see that it is bijective, therefore it is a group isomorphism. This is what we meant when we said that the two groups were the same as abstract groups .     First isomorphism theorem  Given a homomorphism , we can define its kernel as being the subset of elements of that are mapped to the identity element in . It is straightforward to show that it is a subgroup of :  The kernel of a homomorphism  Let and be groups, and a homomorphism. The kernel of is One can show that is a subgroup of .   Prove that is a subgroup of .  In fact, one of the important theorems in group theory is known as the first isomorphism theorem (also sometimes called the fundamental theorem of homomorphisms). It is quite fundamental, as it relates the structure of the kernel and image of any group homomorphism. The statement of the theorem goes as follows:  First isomorphism theorem  Let be a group homomorphism. Then is a normal subgroup of , and the image is isomorphic to the quotient group .    We know that is a subgroup of . Let us show that it is normal. Let , and pick any . We want to show that . Since is a group homomorphism, we have: where (resp. ) denotes the identity element in (resp. in ). Thus we conclude that is in the kernel of , and hence is normal.  The isomorphism between and is simply given by sending the coset generated by to the image of under the group homomorphism. is of course surjective, and it is a good exercise to show that it is also one-to-one, hence an isomorphism.   This theorem is quite deep. In particular, it implies the following result:   Normal subgroups are kernels of group homomorphisms  Any normal subgroup can be realized as the kernel of a group homomorphism.    Given any group and normal subgroup , there is a natural group homomorphism , which sends each element of to the coset to which it belongs. This homomorphism is surjective, but not one-to-one (unless is trivial). The kernel of consists of all elements of that are mapped to the identity coset of in , which is just a copy of itself. Thus one can identify .   The first isomorphism theorem (and the direct corollary above, which is also referred to as first isomorphism theorem) is useful for many reasons. In particular, it can be used to show that a given subgroup is normal, by realizing it as the kernel of a group homomorphism. It can also be used to construct quotient groups as images of group homomorphisms.  The determinant homomorphism  Consider the general linear group and define the mapping by taking the determinant of the matrices (zero is not in the image since contains invertible matrices). The image here is the group of non-zero complex numbers under multiplication. First, let us argue that is a group homomorphism. That is, we must show that it respects the group structure (in the first group the operation is matrix multiplication, in the second group it is product of complex numbers). For any two matrices , , therefore is a group homomorphism.  Since the identity element in the multiplicative group is , the kernel of is given by the subgroup of consisting of matrices with unit determinant, that is . The first isomorphism theorem then implies that is a normal subgroup of .   We have seen another example of group homomorphism when we discussed parity of permutations in and the definition of the alternating group . In this case the first isomorphism theorem can be used to show directly that is always a normal subgroup of .  The parity homomorphism for  Consider the group under multiplication. Consider the mapping that assigns to even permutations and to odd permutations. Let us first show that is a group homomorphism.  For any permutations , we need to show that . What this means is that we must show that the composition of two even or odd permutations is even, while the composition of an even and an odd permutation is odd. But this is clear by definition of parity. If (resp. ) is the number of transpositions in the decomposition of (resp. ), then the number of transpositions in the decomposition of is , and thus if and are both even or odd, then is even, while if is even and odd, or vice-versa, then is odd.  Then is a group homomorphism, and its kernel is the alternating group consisting of even permutations. It thus follows from the first isomorphism theorem that is a normal subgroup of , and that the quotient group is isomorphic to .    "
},
{
  "id": "section-homomorphism-2",
  "level": "2",
  "url": "section-homomorphism.html#section-homomorphism-2",
  "type": "Objectives",
  "number": "1.11",
  "title": "",
  "body": " You should be able to:   Show when a given mapping between groups is a group homomorphism, isomorphism and automorphism.  Find the kernel of a group homomorphism.  Use the first isomorphism theorem to show that a given subgroup is normal.   "
},
{
  "id": "section-homomorphism-4-2",
  "level": "2",
  "url": "section-homomorphism.html#section-homomorphism-4-2",
  "type": "Definition",
  "number": "1.11.1",
  "title": "Group homomorphism.",
  "body": " Group homomorphism  Let and be groups, with corresponding group operations denoted by and respectively. A group homomorphism  is a map that preserves the group structure, that is   "
},
{
  "id": "section-homomorphism-4-4",
  "level": "2",
  "url": "section-homomorphism.html#section-homomorphism-4-4",
  "type": "Example",
  "number": "1.11.2",
  "title": "Trivial homomorphism.",
  "body": " Trivial homomorphism  The most simple example of a homomorphism is called the trivial homomorphism . Take any group , and let be the group consisting of a single element . Then the trivial homomorphism is given by the mapping for all , which trivially preserves the group structure. For any with order , it is of course not an isomorphism, since the mapping is not one-to-one (all elements of are mapped into ).  "
},
{
  "id": "definition-homomorphism",
  "level": "2",
  "url": "section-homomorphism.html#definition-homomorphism",
  "type": "Definition",
  "number": "1.11.3",
  "title": "Group isomorphism and automorphism.",
  "body": " Group isomorphism and automorphism  An isomorphism is a group homomorphism that is bijective. We say that two groups are isomorphic , denoted by , if there is an isomorphism . An isomorphism of a group into itself is called an automorphism .  "
},
{
  "id": "section-homomorphism-4-7",
  "level": "2",
  "url": "section-homomorphism.html#section-homomorphism-4-7",
  "type": "Example",
  "number": "1.11.4",
  "title": "The exponential map.",
  "body": " The exponential map  An interesting example of an isomorphism is given by the exponential map, . The notation denotes the group of real numbers under addition, while denotes the group of positive real numbers under multiplication. The mapping takes any real number and outputs its exponential, which is a positive real number. This mapping preserves the group structure (the operation in the first group is addition, while in the second group it is multiplication). What this means is that the exponential of the sum of two real numbers should be equal to the product of the exponential of these real numbers. Indeed: Thus is a group homomorphism. Moreover, from standard properties of the real exponential it is easy to see that the homomorphism is bijective, thus it is an isomorphism.  "
},
{
  "id": "example-so2-isomorphism",
  "level": "2",
  "url": "section-homomorphism.html#example-so2-isomorphism",
  "type": "Example",
  "number": "1.11.5",
  "title": "<span class=\"process-math\">\\(\\mathbb{R}\/\\mathbb{Z}\\)<\/span> and <span class=\"process-math\">\\(U(1)\\)<\/span>.",
  "body": " and  A similar example was studied in the previous section (see ). We considered the quotient group , and defined a mapping by . As in the previous example, it follows from properties of the exponential that this mapping preserves the group structure (being coset multiplication in and multiplication of exponentials in ), and hence it is a group homomorphism. Moreover, one can see that it is bijective, therefore it is a group isomorphism. This is what we meant when we said that the two groups were the same as abstract groups .  "
},
{
  "id": "section-homomorphism-5-3",
  "level": "2",
  "url": "section-homomorphism.html#section-homomorphism-5-3",
  "type": "Definition",
  "number": "1.11.6",
  "title": "The kernel of a homomorphism.",
  "body": "The kernel of a homomorphism  Let and be groups, and a homomorphism. The kernel of is One can show that is a subgroup of .  "
},
{
  "id": "section-homomorphism-5-4",
  "level": "2",
  "url": "section-homomorphism.html#section-homomorphism-5-4",
  "type": "Checkpoint",
  "number": "1.11.7",
  "title": "",
  "body": "Prove that is a subgroup of . "
},
{
  "id": "section-homomorphism-5-5",
  "level": "2",
  "url": "section-homomorphism.html#section-homomorphism-5-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "first isomorphism theorem "
},
{
  "id": "section-homomorphism-5-6",
  "level": "2",
  "url": "section-homomorphism.html#section-homomorphism-5-6",
  "type": "Theorem",
  "number": "1.11.8",
  "title": "First isomorphism theorem.",
  "body": "First isomorphism theorem  Let be a group homomorphism. Then is a normal subgroup of , and the image is isomorphic to the quotient group .  "
},
{
  "id": "section-homomorphism-5-7",
  "level": "2",
  "url": "section-homomorphism.html#section-homomorphism-5-7",
  "type": "Proof",
  "number": "1.11.2.1",
  "title": "",
  "body": " We know that is a subgroup of . Let us show that it is normal. Let , and pick any . We want to show that . Since is a group homomorphism, we have: where (resp. ) denotes the identity element in (resp. in ). Thus we conclude that is in the kernel of , and hence is normal.  The isomorphism between and is simply given by sending the coset generated by to the image of under the group homomorphism. is of course surjective, and it is a good exercise to show that it is also one-to-one, hence an isomorphism.  "
},
{
  "id": "corollary-normal-kernel",
  "level": "2",
  "url": "section-homomorphism.html#corollary-normal-kernel",
  "type": "Corollary",
  "number": "1.11.9",
  "title": "Normal subgroups are kernels of group homomorphisms.",
  "body": " Normal subgroups are kernels of group homomorphisms  Any normal subgroup can be realized as the kernel of a group homomorphism.  "
},
{
  "id": "section-homomorphism-5-10",
  "level": "2",
  "url": "section-homomorphism.html#section-homomorphism-5-10",
  "type": "Proof",
  "number": "1.11.2.2",
  "title": "",
  "body": " Given any group and normal subgroup , there is a natural group homomorphism , which sends each element of to the coset to which it belongs. This homomorphism is surjective, but not one-to-one (unless is trivial). The kernel of consists of all elements of that are mapped to the identity coset of in , which is just a copy of itself. Thus one can identify .  "
},
{
  "id": "section-homomorphism-5-12",
  "level": "2",
  "url": "section-homomorphism.html#section-homomorphism-5-12",
  "type": "Example",
  "number": "1.11.10",
  "title": "The determinant homomorphism.",
  "body": "The determinant homomorphism  Consider the general linear group and define the mapping by taking the determinant of the matrices (zero is not in the image since contains invertible matrices). The image here is the group of non-zero complex numbers under multiplication. First, let us argue that is a group homomorphism. That is, we must show that it respects the group structure (in the first group the operation is matrix multiplication, in the second group it is product of complex numbers). For any two matrices , , therefore is a group homomorphism.  Since the identity element in the multiplicative group is , the kernel of is given by the subgroup of consisting of matrices with unit determinant, that is . The first isomorphism theorem then implies that is a normal subgroup of .  "
},
{
  "id": "section-homomorphism-5-14",
  "level": "2",
  "url": "section-homomorphism.html#section-homomorphism-5-14",
  "type": "Example",
  "number": "1.11.11",
  "title": "The parity homomorphism for <span class=\"process-math\">\\(S_n\\)<\/span>.",
  "body": "The parity homomorphism for  Consider the group under multiplication. Consider the mapping that assigns to even permutations and to odd permutations. Let us first show that is a group homomorphism.  For any permutations , we need to show that . What this means is that we must show that the composition of two even or odd permutations is even, while the composition of an even and an odd permutation is odd. But this is clear by definition of parity. If (resp. ) is the number of transpositions in the decomposition of (resp. ), then the number of transpositions in the decomposition of is , and thus if and are both even or odd, then is even, while if is even and odd, or vice-versa, then is odd.  Then is a group homomorphism, and its kernel is the alternating group consisting of even permutations. It thus follows from the first isomorphism theorem that is a normal subgroup of , and that the quotient group is isomorphic to .  "
},
{
  "id": "section-fun-stuff-groups",
  "level": "1",
  "url": "section-fun-stuff-groups.html",
  "type": "Section",
  "number": "1.12",
  "title": "Fun stuff",
  "body": " Fun stuff  Let me end this section on finite groups with three interesting problems to think about.   Can you prove that the binomial coefficient is always an integer for any positive integers using group theory?  The set of sensible orientations of a rectangular mattress on a bed forms a group. What group is it? What strategy can you take to rotate periodically your mattress between all its orientations?  For more fun stuff have a look at the Futurama theorem... It's really fun! See for instance https:\/\/en.wikipedia.org\/wiki\/The_Prisoner_of_Benda and https:\/\/theinfosphere.org\/Futurama_theorem , as well as https:\/\/arxiv.org\/abs\/1608.04809 for an interesting generalization.   "
},
{
  "id": "section-representation",
  "level": "1",
  "url": "section-representation.html",
  "type": "Section",
  "number": "2.1",
  "title": "Representations",
  "body": " Representations   You should be able to:   Recall the definition of a representation.  Construct explicitly a few representations of elementary finite groups.  Recognize when a representation is faithful.     Definition  Let us start by defining a group representation, and then study a bunch of examples. We will focus here on representations on finite-dimensional complex vector spaces (but we could easily upgrade vector spaces to Hilbert spaces, and we could also consider vector spaces over other fields than ). After choosing a basis, we can think of those as matrix representations.   Representation of a group  Let be a group. A representation of is a group homomorphism (see for the definition of a group homomorphism), where is a finite-dimensional complex vector space of dimension . We call the dimension of the representation.  After choosing a basis on , we can think of the representation as being given by complex invertible matrices for each group element .   In other words, a representation is a mapping that takes group elements into complex invertible matrices, and this mapping is such that it preserves the group structure. Just as when we discussed homomorphisms vs isomorphisms, we want to distinguish between representations that keep the whole group structure intact, and those that lose some information:   Faithful representations  If is one-to-one (that is, if it is a group isomorphism onto its image), then we say that it is a faithful representation. We say that it is unfaithful otherwise.   Now we can ask many questions about groups. Does every group have a representation (aside from the trivial representation)? If so, how many does it have? What are their dimensions? How do we characterize representations, and how do we distinguish between them? This is the essence of representation theory. In other words, we want to characterize and classify all possible ways that a given group can act. That is, we want to understand its representations.    Examples  But before we study these questions, let us look at a few examples of representations.   Identity representation  We start with the most boring example. For any group , consider the mapping , with , given by sending for all . This is certainly a group homomorphism, but it is a rather boring one. It exists for any group . It is called the identity representation (or trivial representation). For any non-trivial , it is a one-dimensional, unfaithful representation.    The permutation representation of the symmetric group  Let us look at a more interesting example. Consider the symmetric group , which can be understood as the group of permutations of objects. Let us focus on for simplicity. We can think of the three objects as vectors , and . Then a permutation can be represented as a matrix acting on the vector space spanned by these vectors. That is, we can define a representation with the three-dimensional vector space spanned by the vectors . For instance, the cyclic permutation can be represented by the matrix: since by matrix multiplication , and . We could do the same thing for the other permutations in : this gives a three-dimensional representation of . In this way, for we would construct an -dimensional representation. This is a faithful representation, and is sometimes called the permutation representation of .    The regular representation of a finite group  Using the previous example we can easily construct a faithful representation for all finite groups . We know from Cayley's theorem that every finite group of order is isomorphic to a subgroup of . Using the construction of the -dimensional representation of above, this gives us for free an -dimensional representation of , by keeping only the subset of matrices corresponding to the subgroup isomorphic to . This is called the regular representation of ; its dimension is the order of .  For example, one can think of the group of order three as a subgroup of . It is easy to see that is isomorphic to the subgroup of given by the cyclic permutations . Thus, if we denote the elements of by , we can write a three-dimensional representation as You can check that these matrices satisfy the multiplication rules in .    Other representations for  Going back to , we can construct other representations of different dimensions. For instance, there is a one-dimensional representation with given by assigning if is even, and if it is odd. We have already seen that this is a group homomorphism. This is an unfaithful representation.  As a further example, one can construct a two-dimensional representation for . The idea is to think of symmetries of an equilateral triangle. The group of symmetries is the dihedral group of order 6, that is , which turns out to be isomorphic to , as you can check. One can then write two-dimensional matrices that represent the symmetries of the triangle in the plane:     Two-dimensional representation of the quaternion group  The quaternion group is defined by the set with multiplication rules , , , and . One can show that the following complex-valued matrices ( here is the imaginary number) form a faithful representation of :     One-dimensional representations of  In , we defined the cyclic group as the set of 'th roots of unity under multiplication. This is in fact a one-dimensional representation of the abstract group . Indeed, writing the group elements as for is in fact a faithful one-dimensional representation of . But there are other one-dimensional representations. One could write for some fixed ; this gives in total different one-dimensional representations for . We recover the original one for .  Are these all faithful? Certainly not. Setting gives the trivial representation for all , which is clearly not faithful. In general, the representation will be faithful if and only if and are coprime. Can you check that?  For instance, for , if we denote the third root of unity , we get three one-dimensional representations, namely and . The last two are faithful.  For , if we denote the fourth root of unity , we get four one-dimensional representations, namely and . The first and third ones are not faithful, while the second and fourth ones are.    Representations of  Consider now the group of real numbers under addition. To build a representation for this group, we need to rewrite addition as matrix multiplication. How can we do that?  One simple way is to use the exponential map. For any , we define the one-dimensional matrix . Then , hence it is a group homomorphism. In fact, it is an isomorphism onto its image, so it gives a faithful one-dimensional representation.  We can also build a two-dimensional representation easily. Consider the matrices Then , so it is a group homomorphism. Again, it is one-to-one, so it gives a two-dimensional faithful representation.     "
},
{
  "id": "section-representation-2",
  "level": "2",
  "url": "section-representation.html#section-representation-2",
  "type": "Objectives",
  "number": "2.1",
  "title": "",
  "body": " You should be able to:   Recall the definition of a representation.  Construct explicitly a few representations of elementary finite groups.  Recognize when a representation is faithful.   "
},
{
  "id": "section-representation-3-3",
  "level": "2",
  "url": "section-representation.html#section-representation-3-3",
  "type": "Definition",
  "number": "2.1.1",
  "title": "Representation of a group.",
  "body": " Representation of a group  Let be a group. A representation of is a group homomorphism (see for the definition of a group homomorphism), where is a finite-dimensional complex vector space of dimension . We call the dimension of the representation.  After choosing a basis on , we can think of the representation as being given by complex invertible matrices for each group element .  "
},
{
  "id": "section-representation-3-5",
  "level": "2",
  "url": "section-representation.html#section-representation-3-5",
  "type": "Definition",
  "number": "2.1.2",
  "title": "Faithful representations.",
  "body": " Faithful representations  If is one-to-one (that is, if it is a group isomorphism onto its image), then we say that it is a faithful representation. We say that it is unfaithful otherwise.  "
},
{
  "id": "section-representation-4-3",
  "level": "2",
  "url": "section-representation.html#section-representation-4-3",
  "type": "Example",
  "number": "2.1.3",
  "title": "Identity representation.",
  "body": " Identity representation  We start with the most boring example. For any group , consider the mapping , with , given by sending for all . This is certainly a group homomorphism, but it is a rather boring one. It exists for any group . It is called the identity representation (or trivial representation). For any non-trivial , it is a one-dimensional, unfaithful representation.  "
},
{
  "id": "example-representation-sn",
  "level": "2",
  "url": "section-representation.html#example-representation-sn",
  "type": "Example",
  "number": "2.1.4",
  "title": "The permutation representation of the symmetric group <span class=\"process-math\">\\(S_n\\)<\/span>.",
  "body": " The permutation representation of the symmetric group  Let us look at a more interesting example. Consider the symmetric group , which can be understood as the group of permutations of objects. Let us focus on for simplicity. We can think of the three objects as vectors , and . Then a permutation can be represented as a matrix acting on the vector space spanned by these vectors. That is, we can define a representation with the three-dimensional vector space spanned by the vectors . For instance, the cyclic permutation can be represented by the matrix: since by matrix multiplication , and . We could do the same thing for the other permutations in : this gives a three-dimensional representation of . In this way, for we would construct an -dimensional representation. This is a faithful representation, and is sometimes called the permutation representation of .  "
},
{
  "id": "example-regular-representation",
  "level": "2",
  "url": "section-representation.html#example-regular-representation",
  "type": "Example",
  "number": "2.1.5",
  "title": "The regular representation of a finite group.",
  "body": " The regular representation of a finite group  Using the previous example we can easily construct a faithful representation for all finite groups . We know from Cayley's theorem that every finite group of order is isomorphic to a subgroup of . Using the construction of the -dimensional representation of above, this gives us for free an -dimensional representation of , by keeping only the subset of matrices corresponding to the subgroup isomorphic to . This is called the regular representation of ; its dimension is the order of .  For example, one can think of the group of order three as a subgroup of . It is easy to see that is isomorphic to the subgroup of given by the cyclic permutations . Thus, if we denote the elements of by , we can write a three-dimensional representation as You can check that these matrices satisfy the multiplication rules in .  "
},
{
  "id": "example-other-sn",
  "level": "2",
  "url": "section-representation.html#example-other-sn",
  "type": "Example",
  "number": "2.1.6",
  "title": "Other representations for <span class=\"process-math\">\\(S_n\\)<\/span>.",
  "body": " Other representations for  Going back to , we can construct other representations of different dimensions. For instance, there is a one-dimensional representation with given by assigning if is even, and if it is odd. We have already seen that this is a group homomorphism. This is an unfaithful representation.  As a further example, one can construct a two-dimensional representation for . The idea is to think of symmetries of an equilateral triangle. The group of symmetries is the dihedral group of order 6, that is , which turns out to be isomorphic to , as you can check. One can then write two-dimensional matrices that represent the symmetries of the triangle in the plane:   "
},
{
  "id": "example-quaternion",
  "level": "2",
  "url": "section-representation.html#example-quaternion",
  "type": "Example",
  "number": "2.1.7",
  "title": "Two-dimensional representation of the quaternion group.",
  "body": " Two-dimensional representation of the quaternion group  The quaternion group is defined by the set with multiplication rules , , , and . One can show that the following complex-valued matrices ( here is the imaginary number) form a faithful representation of :   "
},
{
  "id": "example-representation-zn",
  "level": "2",
  "url": "section-representation.html#example-representation-zn",
  "type": "Example",
  "number": "2.1.8",
  "title": "One-dimensional representations of <span class=\"process-math\">\\(\\mathbb{Z}_n\\)<\/span>.",
  "body": " One-dimensional representations of  In , we defined the cyclic group as the set of 'th roots of unity under multiplication. This is in fact a one-dimensional representation of the abstract group . Indeed, writing the group elements as for is in fact a faithful one-dimensional representation of . But there are other one-dimensional representations. One could write for some fixed ; this gives in total different one-dimensional representations for . We recover the original one for .  Are these all faithful? Certainly not. Setting gives the trivial representation for all , which is clearly not faithful. In general, the representation will be faithful if and only if and are coprime. Can you check that?  For instance, for , if we denote the third root of unity , we get three one-dimensional representations, namely and . The last two are faithful.  For , if we denote the fourth root of unity , we get four one-dimensional representations, namely and . The first and third ones are not faithful, while the second and fourth ones are.  "
},
{
  "id": "example-representation-r",
  "level": "2",
  "url": "section-representation.html#example-representation-r",
  "type": "Example",
  "number": "2.1.9",
  "title": "Representations of <span class=\"process-math\">\\((\\mathbb{R}, +)\\)<\/span>.",
  "body": " Representations of  Consider now the group of real numbers under addition. To build a representation for this group, we need to rewrite addition as matrix multiplication. How can we do that?  One simple way is to use the exponential map. For any , we define the one-dimensional matrix . Then , hence it is a group homomorphism. In fact, it is an isomorphism onto its image, so it gives a faithful one-dimensional representation.  We can also build a two-dimensional representation easily. Consider the matrices Then , so it is a group homomorphism. Again, it is one-to-one, so it gives a two-dimensional faithful representation.  "
},
{
  "id": "section-properties-representation",
  "level": "1",
  "url": "section-properties-representation.html",
  "type": "Section",
  "number": "2.2",
  "title": "Properties of representations",
  "body": " Properties of representations   You should be able to:   Recall the definition of equivalent representations.  Recall the definition of reducible and irreducible representations.  Construct the restriction of a representation of a group to a given subgroup .  Construct the tensor product of two given matrix representations.     Equivalent representations  We defined representations as group homomorphisms between abstract groups and operators on a vector space . After choosing a basis, we can think of those as invertible matrices. So if we think of representations in terms of matrices, we want to make sure that we only study different representations. What we mean here is that we do not want to distinguish between matrix representations that come from the same operators, but in different choices of bases.  Recall from linear algebra that if you are given a vector equation , and you want to rewrite this equation in a different basis which is obtained by applying the transformation , we get: So, in this new basis with and , we get the equation with . This is what is called a similarity transformation. So we want to say that two representations are the same if they are related by a similarity transformation.   Equivalent representations  We say that two representations and are equivalent if, given a choice of basis for , all matrices and are related by a similarity transformation: for some invertible matrix .   In other words, one can think of equivalent representations as mapping the group elements to the same operators on , but in a different choice of basis.  Note that any two distinct one-dimensional representations cannot be equivalent, since complex numbers commute.    Irreducible and reducible representations  Our goal is to understand and classify representations of groups in general. But not all representations are equally interesting. We want to define a notion of representations that are minimal , in the sense that they are somehow the building blocks for constructing all representations of a given group. Minimal representations should be representations that have no sub-structure . Let us first define the concept of subrepresentation.   Subrepresentation  Let be a representation of a finite group . A vector subspace is said to be -invariant if for all . The restriction of to the subspace is called a subrepresentation .   Thus, if a representation has a subrepresentation, this means that there exists a subspace that is closed under the action of the operators in the image of the representation. So it has some sub-structure. We want our minimal representations, our building blocks, to have no such sub-structure.   Reducible and irreducible representations  If a representation has a non-trivial subrepresentation, then it is said to be reducible . It is otherwise irreducible .   Irreducible representations are the minimal representations that we are looking for. They are the true building blocks of representation theory. In fact, a central goal of representation theory is to establish criteria to determine whether a given representation is irreducible or not, and to classify all possible irreducible representations of a given group.  By the way, in the beginning of this section we said that we would focus on finite-dimensional representations, but that representations could also be defined for infinite-dimensional vector spaces. However, there is a theorem that says that:   Irreducible representations of a finite group  All irreducible representations of a finite group are finite-dimensional.   So as far as irreducible representations of finite groups are concerned, it is sufficient to consider only finite-dimensional representations.    Semisimple representations  Let us now go back to the study of general representations. There is an easy way to construct higher-dimensional representations from lower-dimensional ones. Consider the following example. Suppose that I ask you to give me a 6-dimensional representation of, say, . Well, you could say, sure, I'll start with the trivial representation that assigns 1 to all permutations in , and I'll assign the matrix: to all permutations in . That is certainly a 6-dimensional representation, but it's a rather boring one.  You could be a little fancier, and start instead with the 3-dimensional representation of that we constructed in . If we let be the matrices associated to the group elements in this representation, you could construct a 6-dimensional representation by constructing the block diagonal matrices:   Those are examples of direct sums of representations.   Direct sum of representations  Suppose that and are - and -dimensional representations of a group . We construct the -dimensional direct sum representation by forming block diagonal matrices, with the -dimensional matrices in the upper left block and the -dimensional matrices in the bottom right block:    Representations that are constructed as direct sums are certainly not minimal. More precisely, with our definition of minimality above, we can see that all direct sum representations are reducible. Indeed, consider a direct sum representation . Then the subspaces and are certainly -invariant, as all matrices are block diagonal, and hence do not mix elements of with elements of . Thus the restrictions of to the subspaces and are subrepresentations, and hence is reducible.  So we have seen that all direct sum representations are reducible. But this raises an interesting question: is the converse true? Can all reducible representations be written as direct sums of irreducible representations? In other words, can all reducible representations be written in block diagonal form? We will see shortly that the answer is yes for finite groups, but no in general. Thus it makes sense to distinguish between representations that can or cannot be written as direct sums of irreducible representations.   Semisimple representations  A representation is semisimple (also called completely reducible) if it is a direct sum of irreducible representations.   With this definition, the question becomes: are all representations of a given group semisimple? (i.e. either irreducible or direct sums of irreducible representations.) We will come back to this shortly.     A consequence of the direct sum construction is that for any group, there exists an infinite number of reducible representations, which we can construct as direct sums. This is why, from a classification viewpoint, it is much more interesting to focus on irreducible representations.  However, in physics one often encounters representations that are reducible (in fact semisimple). So it is also interesting to develop methods to find the decomposition of a semisimple representation as a direct sum of irreducible representations. For instance, in the case of a quantum mechanical Hamiltonian with a symmetry group , we know that solutions will transform according to some semisimple representation of . In other words, we can decompose the space of solutions as a direct sum of invariant subspaces according to the decomposition of the semisimple representation as a direct sum of irreducible representations. As we will see later on, all states in a given invariant subspace must be eigenstates of the Hamiltonian with the same energy eigenvalue. Thus, if we are interested in the energy levels of our system, what we first want to do is decompose the space of states into invariant subspaces, that is, decompose the representation into irreducible representations of the symmetry group .     Restriction to subgroups  Reducible representations also arise naturally when one considers a subgroup of a group . A representation of clearly gives a representation of if one keeps only the matrices corresponding to the elements of the subgroup . However, when restricted to a subgroup , a representation that is irreducible for may become reducible for . Indeed, the restricted representation for may have a subrepresentation (suppose for example that all matrices corresponding to the subgroup are block diagonal), while the original representation for may not (suppose that the matrices corresponding to elements of not in are not block diagonal). A central theme in physics is to find how a given irreducible representation of decomposes into a direct sum of irreducible representations of upon restriction to a subgroup .   Restriction to  As an example of this, let us look back at the two-dimensional representation that we constructed in . We reproduce it here for convenience: One can show that this representation is irreducible. Let us now consider the order two subgroup . The restriction of to the subgroup gives the two-dimensional representation: which is now reducible (in fact semisimple), as a representation of , since it is in block diagonal form. It is the direct sum of the trivial representation of and its non-trivial one-dimensional representation.     Tensor product representations  We have already seen one way of constructing higher-dimensional representations from lower-dimensional ones. Given two representations and of the same group, of dimensions and respectively, we have already seen how to construct an -dimensional representation on by adjoining the matrices into block diagonal matrices. We called this construction the direct sum, and denoted it by .  There is another way to construct higher-dimensional representations from lower-dimensional ones. We can also take the product of representations to construct a new -dimensional representation: this is called the tensor product representation, and we denote it by . What we are really doing here is defining a new representation that is an operator on the tensor product of the underlying vector spaces. If you know what this means, great, otherwise I will simply be pedestrian here and construct the matrix representation explicitly.  Let us start with the simpler case where and are two-dimensional representations, with matrices: Then the matrices are constructed by taking the product of all matrix entries (this is not a matrix product of course):   It is easy to see how this generalizes to arbitrary and . The tensor product matrices are constructed as: where of course one could expand out by writing down the matrices explicitly as above.  We call the corresponding representation the tensor product representation . Such tensor product representations occur frequently in physics, for instance when taking the product of wave-functions in quantum mechanics.   Check that the tensor product representation constructed above is indeed a representation, i.e. that is a group homomorphism.   One important point is that even if and are irreducible representations of , the tensor product may be reducible. In fact often in particle physics one needs to determine how the tensor product of two irreducible representations decomposes into a sum of irreducible representations.   "
},
{
  "id": "section-properties-representation-2",
  "level": "2",
  "url": "section-properties-representation.html#section-properties-representation-2",
  "type": "Objectives",
  "number": "2.2",
  "title": "",
  "body": " You should be able to:   Recall the definition of equivalent representations.  Recall the definition of reducible and irreducible representations.  Construct the restriction of a representation of a group to a given subgroup .  Construct the tensor product of two given matrix representations.   "
},
{
  "id": "section-properties-representation-3-4",
  "level": "2",
  "url": "section-properties-representation.html#section-properties-representation-3-4",
  "type": "Definition",
  "number": "2.2.1",
  "title": "Equivalent representations.",
  "body": " Equivalent representations  We say that two representations and are equivalent if, given a choice of basis for , all matrices and are related by a similarity transformation: for some invertible matrix .  "
},
{
  "id": "definition-subrepresentation",
  "level": "2",
  "url": "section-properties-representation.html#definition-subrepresentation",
  "type": "Definition",
  "number": "2.2.2",
  "title": "Subrepresentation.",
  "body": " Subrepresentation  Let be a representation of a finite group . A vector subspace is said to be -invariant if for all . The restriction of to the subspace is called a subrepresentation .  "
},
{
  "id": "definition-reducible",
  "level": "2",
  "url": "section-properties-representation.html#definition-reducible",
  "type": "Definition",
  "number": "2.2.3",
  "title": "Reducible and irreducible representations.",
  "body": " Reducible and irreducible representations  If a representation has a non-trivial subrepresentation, then it is said to be reducible . It is otherwise irreducible .  "
},
{
  "id": "theorem-finite-representations",
  "level": "2",
  "url": "section-properties-representation.html#theorem-finite-representations",
  "type": "Theorem",
  "number": "2.2.4",
  "title": "Irreducible representations of a finite group.",
  "body": " Irreducible representations of a finite group  All irreducible representations of a finite group are finite-dimensional.  "
},
{
  "id": "definition-direct-sum",
  "level": "2",
  "url": "section-properties-representation.html#definition-direct-sum",
  "type": "Definition",
  "number": "2.2.5",
  "title": "Direct sum of representations.",
  "body": " Direct sum of representations  Suppose that and are - and -dimensional representations of a group . We construct the -dimensional direct sum representation by forming block diagonal matrices, with the -dimensional matrices in the upper left block and the -dimensional matrices in the bottom right block:   "
},
{
  "id": "definition-semisimple",
  "level": "2",
  "url": "section-properties-representation.html#definition-semisimple",
  "type": "Definition",
  "number": "2.2.6",
  "title": "Semisimple representations.",
  "body": " Semisimple representations  A representation is semisimple (also called completely reducible) if it is a direct sum of irreducible representations.  "
},
{
  "id": "subsection-semisimple-10",
  "level": "2",
  "url": "section-properties-representation.html#subsection-semisimple-10",
  "type": "Remark",
  "number": "2.2.7",
  "title": "",
  "body": " A consequence of the direct sum construction is that for any group, there exists an infinite number of reducible representations, which we can construct as direct sums. This is why, from a classification viewpoint, it is much more interesting to focus on irreducible representations.  However, in physics one often encounters representations that are reducible (in fact semisimple). So it is also interesting to develop methods to find the decomposition of a semisimple representation as a direct sum of irreducible representations. For instance, in the case of a quantum mechanical Hamiltonian with a symmetry group , we know that solutions will transform according to some semisimple representation of . In other words, we can decompose the space of solutions as a direct sum of invariant subspaces according to the decomposition of the semisimple representation as a direct sum of irreducible representations. As we will see later on, all states in a given invariant subspace must be eigenstates of the Hamiltonian with the same energy eigenvalue. Thus, if we are interested in the energy levels of our system, what we first want to do is decompose the space of states into invariant subspaces, that is, decompose the representation into irreducible representations of the symmetry group .  "
},
{
  "id": "section-properties-representation-6-3",
  "level": "2",
  "url": "section-properties-representation.html#section-properties-representation-6-3",
  "type": "Example",
  "number": "2.2.8",
  "title": "Restriction to <span class=\"process-math\">\\(\\mathbb{Z}_2 \\subset S_3\\)<\/span>.",
  "body": " Restriction to  As an example of this, let us look back at the two-dimensional representation that we constructed in . We reproduce it here for convenience: One can show that this representation is irreducible. Let us now consider the order two subgroup . The restriction of to the subgroup gives the two-dimensional representation: which is now reducible (in fact semisimple), as a representation of , since it is in block diagonal form. It is the direct sum of the trivial representation of and its non-trivial one-dimensional representation.  "
},
{
  "id": "section-properties-representation-7-6",
  "level": "2",
  "url": "section-properties-representation.html#section-properties-representation-7-6",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "tensor product representation "
},
{
  "id": "section-properties-representation-7-7",
  "level": "2",
  "url": "section-properties-representation.html#section-properties-representation-7-7",
  "type": "Checkpoint",
  "number": "2.2.9",
  "title": "",
  "body": " Check that the tensor product representation constructed above is indeed a representation, i.e. that is a group homomorphism.  "
},
{
  "id": "section-unitary",
  "level": "1",
  "url": "section-unitary.html",
  "type": "Section",
  "number": "2.3",
  "title": "Unitary representations",
  "body": " Unitary representations   You should be able to:   Determine whether an explicitly given representation is unitary.  Recall and state the unitarity theorem for finite groups.     One type of representation is particularly important in physics: unitary representations. Those are widely used in quantum mechanics. So studying unitary representations in general allows physicists to learn lots of interesting things about quantum systems. You can look at these slides by Peter Woit if you want to know more about this, but we will come back to this later on in this course.  Mathematically, unitary representations are also generally easier to handle than general representations: they satisfy nice properties not shared by general representations. It turns out that for finite groups, all representations are equivalent to unitary representations. This is not so simple for infinite groups though.    Review of linear algebra  Let us start by reviewing a bit of linear algebra.   Adjoint of a matrix  Let be an matrix with complex-valued entries. We write for its complex conjugate, obtained by complex conjugating the entries. We write for the transpose of the complex conjugated matrix. is called the adjoint (or Hermitian conjugate).    Note that in the literature, particularly in the mathematics literature, the notation is often used to denote the adjoint .    Hermitian matrices  A matrix is Hermitian if .   Hermitian matrices are also all over the place in quantum mechanics, since observables are generally understood in terms of Hermitian operators on the Hilbert space of states. The eigenvalues of these operators correspond to the possible values of the particular observable variables represented by the operators. This interpretation makes sense because of the following fundamental result in linear algebra:   Eigenvalues of Hermitian matrices  All eigenvalues of a Hermitian matrix are real, and has linearly independent eigenvectors that can all be chosen to be orthogonal.   Another type of complex-valued matrix is important:   Unitary matrices  We say that a matrix is unitary if , that is, .   Unitary matrices preserve the inner product on a complex vector space, just like orthogonal matrices preserve the scalar product on real vector spaces. Given two vectors , the standard inner product is defined as . Then a unitary transformation preserves the inner product, since This is why unitary operators are important in quantum mechanics: they can be used to do changes of bases while preserving orthogonality between basis vectors according to the inner product. They behave just like rotations but in a complex vector space.  Another nice property of unitary matrices concerns their eigenvalues. While eigenvalues of Hermitian matrices are real, eigenvalues of unitary matrices are generally complex, but of a very particular form: they must lie on the unit circle. In other words, they must have modulus 1. This means that they can be written as for some angle .  It also turns out that unitary and Hermitian matrices are closely related. Indeed, the theorem about eigenvalues of Hermitian matrices above relies on the fundamental statement that any Hermitian matrix can be diagonalized by an appropriate unitary transformation. That is, for any Hermitian matrix , there exists a unitary matrix such that is a diagonal matrix.   Prove that any Hermitian matrix can be diagonalized by an appropriate unitary transformation.     The unitarity theorem  Let us now go back to representations.   Unitary representation  If all matrices of a representation of a group are unitary, we say that the representation is unitary .    Unitary representations may seem very special and constrained. This raises a question: how common are unitary representations?  Let us consider first one-dimensional representations of a finite group . To any element , a one-dimensional representation associates a complex number . (This is the polar form of a non-zero complex number, where is the modulus, and .) Since is finite, we know that has finite order, and hence there must exist an integer such that . That is, . This is only possible if . In other words, what this means is that has modulus one, and hence is a one-dimensional unitary matrix, since . Therefore, all one-dimensional representations of finite groups are unitary. Note that it was key in the argument that the group is finite.  Does there exist a similar statement for higher-dimensional representations of finite groups? This is the content of the important unitarity theorem, the main result that we prove in this section:   Unitarity theorem  Any finite-dimensional representation of a finite group is equivalent to a unitary representation. In other words, it can be brought into unitary form by a similarity transformation.     Let be a finite group, and be an -dimensional representation. The proof is constructive: for any such , we will construct an equivalent representation that is explicitly unitary.  To this end, let us first introduce the matrix: This matrix is interesting. For instance, it satisfies the following invariance property. For any , The last line follows because of the Rearrangement theorem , since multiplying the group elements by a fixed element only rearranges the terms in the sum. This invariance property will be useful later on.  Now notice that is Hermitian, since . Thus we know that it has real eigenvalues, and that it can be diagonalized by a unitary matrix. Hence we can write , where is a diagonal matrix with real entries and is unitary. Further, we now show that has real positive entries. We have: where we defined . Now consider the 'th diagonal entry . It is given by summing over the contributions given by , where denotes the 'th column vector in . Since for each and each , is a non-zero vector, then , and hence .  We then define the diagonal matrix whose entries are the square roots of the entries of , and as the inverse of . We now form the matrices , and their adjoints . Why are we constructing these matrices? Note that, since is unitary, and hence , the transformation is a similarity transformation. Thus the representations furnished by the matrices and are equivalent. Our goal is to show that the new representation is explicitly unitary, which would prove the theorem, namely that any representation of a finite group is equivalent to a unitary representation.  So let us show that the matrices are unitary. We have: where we used the invariance property . Thus for any finite-dimensional representation of a finite group , we have constructed a new, equivalent unitary representation , given by the set of unitary matrices . We have thus proved that all finite-dimensional representations of finite groups are equivalent to unitary representations.    Note here that the requirement of having a finite group was crucial in the proof. Otherwise, the expression doesn't even make sense, since the sum would be over an infinite set (or a continuous space if the group is continuous).    In view of , we may ask: is the unitarity theorem still true for infinite groups, either discrete or continuous? Consider for example the infinite continuous group , and the two-dimensional representation: that we encountered in . We have: which is not the identity for non-zero . So this is not a unitary transformation, and one can show that it cannot be brought into a unitary transformation by a similarity transformation. In fact, the same representation restricted to is also not unitary for the infinite but discrete group .  So for what kind of groups, beyond finite groups, is the unitarity theorem true? The general result is that the theorem holds if the group is compact . To define compact groups, we first need to define the concept of topological groups. Topological groups are groups that are given the extra structure of a topology on , such that the group's binary operation and the function mapping elements to their inverses are continuous with respect to this topology. Then, a compact group is a topological group such that its topology is compact.  In the end, the key point is that because of the existence of this compact topology on , for compact groups we can replace the sum over elements of the group by an appropriate integral over the continuous group with respect to some measure (the Haar measure), and the resulting integral then converges. Using this the proof above goes through with minor modifications, and the unitarity theorem holds for compact groups. Examples of compact groups include and , which appear frequently in physics. Note however that the Lorentz group is not compact.  Note that not only does the unitarity theorem hold for compact groups, but also applies to compact groups: all irreducible representations of compact groups are finite-dimensional.    "
},
{
  "id": "section-unitary-2",
  "level": "2",
  "url": "section-unitary.html#section-unitary-2",
  "type": "Objectives",
  "number": "2.3",
  "title": "",
  "body": " You should be able to:   Determine whether an explicitly given representation is unitary.  Recall and state the unitarity theorem for finite groups.   "
},
{
  "id": "section-unitary-4-3",
  "level": "2",
  "url": "section-unitary.html#section-unitary-4-3",
  "type": "Definition",
  "number": "2.3.1",
  "title": "Adjoint of a matrix.",
  "body": " Adjoint of a matrix  Let be an matrix with complex-valued entries. We write for its complex conjugate, obtained by complex conjugating the entries. We write for the transpose of the complex conjugated matrix. is called the adjoint (or Hermitian conjugate).  "
},
{
  "id": "section-unitary-4-4",
  "level": "2",
  "url": "section-unitary.html#section-unitary-4-4",
  "type": "Remark",
  "number": "2.3.2",
  "title": "",
  "body": " Note that in the literature, particularly in the mathematics literature, the notation is often used to denote the adjoint .  "
},
{
  "id": "section-unitary-4-5",
  "level": "2",
  "url": "section-unitary.html#section-unitary-4-5",
  "type": "Definition",
  "number": "2.3.3",
  "title": "Hermitian matrices.",
  "body": " Hermitian matrices  A matrix is Hermitian if .  "
},
{
  "id": "section-unitary-4-7",
  "level": "2",
  "url": "section-unitary.html#section-unitary-4-7",
  "type": "Theorem",
  "number": "2.3.4",
  "title": "Eigenvalues of Hermitian matrices.",
  "body": " Eigenvalues of Hermitian matrices  All eigenvalues of a Hermitian matrix are real, and has linearly independent eigenvectors that can all be chosen to be orthogonal.  "
},
{
  "id": "section-unitary-4-9",
  "level": "2",
  "url": "section-unitary.html#section-unitary-4-9",
  "type": "Definition",
  "number": "2.3.5",
  "title": "Unitary matrices.",
  "body": " Unitary matrices  We say that a matrix is unitary if , that is, .  "
},
{
  "id": "section-unitary-4-13",
  "level": "2",
  "url": "section-unitary.html#section-unitary-4-13",
  "type": "Checkpoint",
  "number": "2.3.6",
  "title": "",
  "body": " Prove that any Hermitian matrix can be diagonalized by an appropriate unitary transformation.  "
},
{
  "id": "section-unitary-5-3",
  "level": "2",
  "url": "section-unitary.html#section-unitary-5-3",
  "type": "Definition",
  "number": "2.3.7",
  "title": "Unitary representation.",
  "body": " Unitary representation  If all matrices of a representation of a group are unitary, we say that the representation is unitary .  "
},
{
  "id": "theorem-unitarity",
  "level": "2",
  "url": "section-unitary.html#theorem-unitarity",
  "type": "Theorem",
  "number": "2.3.8",
  "title": "Unitarity theorem.",
  "body": " Unitarity theorem  Any finite-dimensional representation of a finite group is equivalent to a unitary representation. In other words, it can be brought into unitary form by a similarity transformation.  "
},
{
  "id": "section-unitary-5-8",
  "level": "2",
  "url": "section-unitary.html#section-unitary-5-8",
  "type": "Proof",
  "number": "2.3.2.1",
  "title": "",
  "body": " Let be a finite group, and be an -dimensional representation. The proof is constructive: for any such , we will construct an equivalent representation that is explicitly unitary.  To this end, let us first introduce the matrix: This matrix is interesting. For instance, it satisfies the following invariance property. For any , The last line follows because of the Rearrangement theorem , since multiplying the group elements by a fixed element only rearranges the terms in the sum. This invariance property will be useful later on.  Now notice that is Hermitian, since . Thus we know that it has real eigenvalues, and that it can be diagonalized by a unitary matrix. Hence we can write , where is a diagonal matrix with real entries and is unitary. Further, we now show that has real positive entries. We have: where we defined . Now consider the 'th diagonal entry . It is given by summing over the contributions given by , where denotes the 'th column vector in . Since for each and each , is a non-zero vector, then , and hence .  We then define the diagonal matrix whose entries are the square roots of the entries of , and as the inverse of . We now form the matrices , and their adjoints . Why are we constructing these matrices? Note that, since is unitary, and hence , the transformation is a similarity transformation. Thus the representations furnished by the matrices and are equivalent. Our goal is to show that the new representation is explicitly unitary, which would prove the theorem, namely that any representation of a finite group is equivalent to a unitary representation.  So let us show that the matrices are unitary. We have: where we used the invariance property . Thus for any finite-dimensional representation of a finite group , we have constructed a new, equivalent unitary representation , given by the set of unitary matrices . We have thus proved that all finite-dimensional representations of finite groups are equivalent to unitary representations.  "
},
{
  "id": "remark-finite-unitarity",
  "level": "2",
  "url": "section-unitary.html#remark-finite-unitarity",
  "type": "Remark",
  "number": "2.3.9",
  "title": "",
  "body": " Note here that the requirement of having a finite group was crucial in the proof. Otherwise, the expression doesn't even make sense, since the sum would be over an infinite set (or a continuous space if the group is continuous).  "
},
{
  "id": "section-unitary-5-10",
  "level": "2",
  "url": "section-unitary.html#section-unitary-5-10",
  "type": "Remark",
  "number": "2.3.10",
  "title": "",
  "body": " In view of , we may ask: is the unitarity theorem still true for infinite groups, either discrete or continuous? Consider for example the infinite continuous group , and the two-dimensional representation: that we encountered in . We have: which is not the identity for non-zero . So this is not a unitary transformation, and one can show that it cannot be brought into a unitary transformation by a similarity transformation. In fact, the same representation restricted to is also not unitary for the infinite but discrete group .  So for what kind of groups, beyond finite groups, is the unitarity theorem true? The general result is that the theorem holds if the group is compact . To define compact groups, we first need to define the concept of topological groups. Topological groups are groups that are given the extra structure of a topology on , such that the group's binary operation and the function mapping elements to their inverses are continuous with respect to this topology. Then, a compact group is a topological group such that its topology is compact.  In the end, the key point is that because of the existence of this compact topology on , for compact groups we can replace the sum over elements of the group by an appropriate integral over the continuous group with respect to some measure (the Haar measure), and the resulting integral then converges. Using this the proof above goes through with minor modifications, and the unitarity theorem holds for compact groups. Examples of compact groups include and , which appear frequently in physics. Note however that the Lorentz group is not compact.  Note that not only does the unitarity theorem hold for compact groups, but also applies to compact groups: all irreducible representations of compact groups are finite-dimensional.  "
},
{
  "id": "section-semisimple",
  "level": "1",
  "url": "section-semisimple.html",
  "type": "Section",
  "number": "2.4",
  "title": "Semisimplicity",
  "body": " Semisimplicity   You should be able to:   Recall that every representation of a finite group is semisimple.    In and we introduced reducible and semisimple representations. We then asked whether all representations of a given group are semisimple. That is, whether all representations are either irreducible or can be written as direct sums of irreducible representations. With our detour study of unitary representations, we are now in a position to answer this question for finite groups.  We said earlier that unitary representations are quite nice, and satisfy properties that are not shared by all representations. An example of this is the following important theorem.   Unitary representations are semisimple  All finite-dimensional unitary representations are semisimple. That is, all finite-dimensional unitary representations are either irreducible or direct sums of irreducible representations.    Let be a unitary representation. If is irreducible, then we are done. So let us assume that is reducible. Then there exists a non-trivial -invariant subspace . Let be the orthogonal complement of in . Then . We now show that is also -invariant, and hence the representation must leave both and its orthogonal complement invariant. This means that it must decompose in block diagonal form, i.e. it is a direct sum of representations.  To prove this, we formulate the -invariance condition using projection operators. Recall a few facts from linear algebra. A projection on a vector space is an operator such that . Let be the range of , and be its kernel. Then one can think of as projecting vectors onto the subspace . Further, it follows that , and that is also a projection, but now onto the subspace . If we have a notion of inner product on , we can define an orthogonal projection : a projection for which the range and the kernel are orthogonal. A projection is orthogonal if and only if it is given by a Hermitian matrix.  Let us then introduce an orthogonal (thus Hermitian) projection matrix onto the subspace , that is , with and . Then the statement that is -invariant can be written as the condition that for all . This is because the projection operator acts as the identity operator on the subspace , and for all , so the condition that for all will be satisfied if and only if for all .  Take the Hermitian conjugate on both sides. We get the condition . We know that the matrices are unitary, and hence . Thus the condition becomes , but since this must be true for all , we can write it simply as for all . Reorganizing, we get: that is, But the projection matrix projects on the orthogonal complement of the subspace . Since , this means that must decompose in block diagonal form, i.e. it is a direct sum of representations.  We continue this process inductively. Since the representation is finite-dimensional, the process must stop at some point, and we end up with being a direct sum of irreducible representations, that is, a semisimple representation.   Now we can use this key result to study whether representations of finite groups can be written as direct sums of irreducible representations. Indeed, in we showed that all finite-dimensional representations of finite groups are equivalent to unitary representations. Therefore implies the following corollary:   Finite-dimensional representations of finite groups are semisimple  All finite-dimensional representations of finite groups are equivalent to semisimple representations. That is, they are either irreducible or equivalent to direct sums of irreducible representations.   Thus as far as finite groups are concerned, irreducible representations really are the true building blocks, since all finite-dimensional representations can be constructed as direct sums of irreducible representations.   The key result here is , which applies to finite-dimensional unitary representations in general, regardless of whether the group is finite or infinite. Moreover, for the case of compact groups, such as and , the unitarity theorem also holds. Thus one can generalize to compact groups: all finite-dimensional representations of compact groups are either irreducible or equivalent to direct sums of irreducible representations.  However, just like the unitarity theorem, this is not true in general for infinite groups. For instance, consider the two-dimensional representation of given by This representation is not a direct sum, hence it is not semisimple, but it is reducible. Indeed, the subspace spanned by is invariant, hence this two-dimensional representation has a one-dimensional subrepresentation, even if it is not block diagonal and cannot be brought into block diagonal form by a similarity transformation.   The outcome of the last two sections is that, as far as finite (or compact) groups are concerned, we only have to deal with direct sums of irreducible representations (up to equivalence). Phew!  "
},
{
  "id": "section-semisimple-2",
  "level": "2",
  "url": "section-semisimple.html#section-semisimple-2",
  "type": "Objectives",
  "number": "2.4",
  "title": "",
  "body": " You should be able to:   Recall that every representation of a finite group is semisimple.   "
},
{
  "id": "theorem-unitary-semisimple",
  "level": "2",
  "url": "section-semisimple.html#theorem-unitary-semisimple",
  "type": "Theorem",
  "number": "2.4.1",
  "title": "Unitary representations are semisimple.",
  "body": " Unitary representations are semisimple  All finite-dimensional unitary representations are semisimple. That is, all finite-dimensional unitary representations are either irreducible or direct sums of irreducible representations.  "
},
{
  "id": "section-semisimple-6",
  "level": "2",
  "url": "section-semisimple.html#section-semisimple-6",
  "type": "Proof",
  "number": "2.4.1",
  "title": "",
  "body": " Let be a unitary representation. If is irreducible, then we are done. So let us assume that is reducible. Then there exists a non-trivial -invariant subspace . Let be the orthogonal complement of in . Then . We now show that is also -invariant, and hence the representation must leave both and its orthogonal complement invariant. This means that it must decompose in block diagonal form, i.e. it is a direct sum of representations.  To prove this, we formulate the -invariance condition using projection operators. Recall a few facts from linear algebra. A projection on a vector space is an operator such that . Let be the range of , and be its kernel. Then one can think of as projecting vectors onto the subspace . Further, it follows that , and that is also a projection, but now onto the subspace . If we have a notion of inner product on , we can define an orthogonal projection : a projection for which the range and the kernel are orthogonal. A projection is orthogonal if and only if it is given by a Hermitian matrix.  Let us then introduce an orthogonal (thus Hermitian) projection matrix onto the subspace , that is , with and . Then the statement that is -invariant can be written as the condition that for all . This is because the projection operator acts as the identity operator on the subspace , and for all , so the condition that for all will be satisfied if and only if for all .  Take the Hermitian conjugate on both sides. We get the condition . We know that the matrices are unitary, and hence . Thus the condition becomes , but since this must be true for all , we can write it simply as for all . Reorganizing, we get: that is, But the projection matrix projects on the orthogonal complement of the subspace . Since , this means that must decompose in block diagonal form, i.e. it is a direct sum of representations.  We continue this process inductively. Since the representation is finite-dimensional, the process must stop at some point, and we end up with being a direct sum of irreducible representations, that is, a semisimple representation.  "
},
{
  "id": "corollary-finite-semisimple",
  "level": "2",
  "url": "section-semisimple.html#corollary-finite-semisimple",
  "type": "Corollary",
  "number": "2.4.2",
  "title": "Finite-dimensional representations of finite groups are semisimple.",
  "body": " Finite-dimensional representations of finite groups are semisimple  All finite-dimensional representations of finite groups are equivalent to semisimple representations. That is, they are either irreducible or equivalent to direct sums of irreducible representations.  "
},
{
  "id": "section-semisimple-10",
  "level": "2",
  "url": "section-semisimple.html#section-semisimple-10",
  "type": "Remark",
  "number": "2.4.3",
  "title": "",
  "body": " The key result here is , which applies to finite-dimensional unitary representations in general, regardless of whether the group is finite or infinite. Moreover, for the case of compact groups, such as and , the unitarity theorem also holds. Thus one can generalize to compact groups: all finite-dimensional representations of compact groups are either irreducible or equivalent to direct sums of irreducible representations.  However, just like the unitarity theorem, this is not true in general for infinite groups. For instance, consider the two-dimensional representation of given by This representation is not a direct sum, hence it is not semisimple, but it is reducible. Indeed, the subspace spanned by is invariant, hence this two-dimensional representation has a one-dimensional subrepresentation, even if it is not block diagonal and cannot be brought into block diagonal form by a similarity transformation.  "
},
{
  "id": "section-schur",
  "level": "1",
  "url": "section-schur.html",
  "type": "Section",
  "number": "2.5",
  "title": "Schur’s lemmas",
  "body": " Schur's lemmas   You should be able to:   Recall, state and prove Schur's first and second lemmas.  Recall that all irreducible representations of finite abelian groups are one-dimensional.     The two lemmas of Schur are fundamental in representation theory. The ultimate goal of the next few sections is to develop tools to determine whether a given representation is irreducible or not. The fundamental result in this direction is called the great orthogonality theorem . But to be able to prove this theorem, we first need to introduce two lemmas that are interesting in their own right, known as Schur's lemmas .  Schur's lemmas are concerned with the type of matrices that commute with all matrices of irreducible representations of a finite group . This will be important to prove the great orthogonality theorem.    Schur's first lemma  Schur's first lemma gives us a criterion to determine when two irreducible representations are equivalent.   Schur's first lemma  Let and be two irreducible representations of a finite group . If a matrix is such that then either , or is an invertible square matrix and hence the two representations are equivalent.    Suppose that is -dimensional, and is -dimensional. First we note that is an matrix. Suppose that there is a subspace such that if and only if . Let be the projection matrix on the subspace . Then . It follows that But then, this implies that for all , or, in other words, for any . This means that is a -invariant subspace. Since is irreducible, the only possible invariant subspaces are the trivial ones, namely either or . In the first case, this implies that . In the second case, this means that is never zero for all non-zero .  We can redo the same argument by starting with a subspace such that if and only if . Following the same steps as above, we end up with two possibilities; either or is never zero for all non-zero .  So we are left with two cases: either , or and are never zero for non-zero and . We now show that the second case implies that is an invertible square matrix. First, if the number of rows is less than the number of columns, then there must exist a non-zero such that , which is a contradiction. Similarly, if the number of columns is less than the number of rows, then there must exist a non-zero such that , which is a contradiction. Therefore must be square, that is, . Finally, we know that a square matrix has a non-trivial kernel if and only if its determinant is zero. Therefore must have non-zero determinant, or equivalently, it must be invertible.  Therefore, we conclude that either or is an invertible square matrix. In the latter case, it then follows that that is, and are equivalent representations.     Schur's second lemma  The second lemma studies what kind of matrices commute with all matrices of a given irreducible representation.   Schur's second lemma  Let be an irreducible representation of a finite group . If a matrix commutes with for all , that is then for some . In other words, is a constant multiple of the identity matrix.   This is a rather powerful statement. In general, if you were given a bunch of matrices , there would potentially be many matrices that commute with all of those. However, if the matrices are not arbitrary but actually form an irreducible representation of a finite group, things are much more constrained: only multiples of the identity matrix commute with the .   The second lemma is a direct consequence of the first one. must have at least one eigenvalue, which we call . Then has determinant zero, and hence is not invertible. But since , it follows that: From Schur's first lemma , it then follows that , since is not invertible. Therefore for some .     Irreducible representations of abelian groups  A direct consequence of Schur's second lemma is the following theorem:   Irreducible representations of finite abelian groups  All irreducible representations of finite abelian groups are one-dimensional.    Let be an irreducible representation of a finite abelian group . Then for any , commutes with all , . Thus, by Schur's second lemma, for some . This is true for all , and hence all are scalar multiples of the identity matrix. It then follows that the only way that can be irreducible is if it is one-dimensional.   Note that as usual, while we stated the result only for finite groups, it holds whenever Schur's second lemma holds. In particular, it is true for compact groups: all complex irreducible representations of compact abelian groups are one-dimensional.   "
},
{
  "id": "section-schur-2",
  "level": "2",
  "url": "section-schur.html#section-schur-2",
  "type": "Objectives",
  "number": "2.5",
  "title": "",
  "body": " You should be able to:   Recall, state and prove Schur's first and second lemmas.  Recall that all irreducible representations of finite abelian groups are one-dimensional.   "
},
{
  "id": "lemma-schur-first",
  "level": "2",
  "url": "section-schur.html#lemma-schur-first",
  "type": "Lemma",
  "number": "2.5.1",
  "title": "Schur’s first lemma.",
  "body": " Schur's first lemma  Let and be two irreducible representations of a finite group . If a matrix is such that then either , or is an invertible square matrix and hence the two representations are equivalent.  "
},
{
  "id": "section-schur-4-4",
  "level": "2",
  "url": "section-schur.html#section-schur-4-4",
  "type": "Proof",
  "number": "2.5.1.1",
  "title": "",
  "body": " Suppose that is -dimensional, and is -dimensional. First we note that is an matrix. Suppose that there is a subspace such that if and only if . Let be the projection matrix on the subspace . Then . It follows that But then, this implies that for all , or, in other words, for any . This means that is a -invariant subspace. Since is irreducible, the only possible invariant subspaces are the trivial ones, namely either or . In the first case, this implies that . In the second case, this means that is never zero for all non-zero .  We can redo the same argument by starting with a subspace such that if and only if . Following the same steps as above, we end up with two possibilities; either or is never zero for all non-zero .  So we are left with two cases: either , or and are never zero for non-zero and . We now show that the second case implies that is an invertible square matrix. First, if the number of rows is less than the number of columns, then there must exist a non-zero such that , which is a contradiction. Similarly, if the number of columns is less than the number of rows, then there must exist a non-zero such that , which is a contradiction. Therefore must be square, that is, . Finally, we know that a square matrix has a non-trivial kernel if and only if its determinant is zero. Therefore must have non-zero determinant, or equivalently, it must be invertible.  Therefore, we conclude that either or is an invertible square matrix. In the latter case, it then follows that that is, and are equivalent representations.  "
},
{
  "id": "lemma-schur-second",
  "level": "2",
  "url": "section-schur.html#lemma-schur-second",
  "type": "Lemma",
  "number": "2.5.2",
  "title": "Schur’s second lemma.",
  "body": " Schur's second lemma  Let be an irreducible representation of a finite group . If a matrix commutes with for all , that is then for some . In other words, is a constant multiple of the identity matrix.  "
},
{
  "id": "section-schur-5-5",
  "level": "2",
  "url": "section-schur.html#section-schur-5-5",
  "type": "Proof",
  "number": "2.5.2.1",
  "title": "",
  "body": " The second lemma is a direct consequence of the first one. must have at least one eigenvalue, which we call . Then has determinant zero, and hence is not invertible. But since , it follows that: From Schur's first lemma , it then follows that , since is not invertible. Therefore for some .  "
},
{
  "id": "theorem-abelian-irreducible",
  "level": "2",
  "url": "section-schur.html#theorem-abelian-irreducible",
  "type": "Theorem",
  "number": "2.5.3",
  "title": "Irreducible representations of finite abelian groups.",
  "body": " Irreducible representations of finite abelian groups  All irreducible representations of finite abelian groups are one-dimensional.  "
},
{
  "id": "section-schur-6-4",
  "level": "2",
  "url": "section-schur.html#section-schur-6-4",
  "type": "Proof",
  "number": "2.5.3.1",
  "title": "",
  "body": " Let be an irreducible representation of a finite abelian group . Then for any , commutes with all , . Thus, by Schur's second lemma, for some . This is true for all , and hence all are scalar multiples of the identity matrix. It then follows that the only way that can be irreducible is if it is one-dimensional.  "
},
{
  "id": "section-got",
  "level": "1",
  "url": "section-got.html",
  "type": "Section",
  "number": "2.6",
  "title": "The great orthogonality theorem",
  "body": " The great orthogonality theorem   You should be able to:   Recall, state and prove the great orthogonality theorem.  Deduce immediate consequences of the great orthogonality theorem.    We are now in a position to prove one of the most fundamental results in representation theory: the great orthogonality theorem. In essence, what the theorem says is that if we think of irreducible representations as being given by vectors of matrices , where the vectors are indexed by the group elements, then they satisfy orthogonality relations. This is key to determine the possible irreducible representations of a given group.   The great orthogonality theorem  Let and be two inequivalent irreducible unitary representations of a finite group . Let and denote the matrix elements of the corresponding matrices, for all . Then  For the matrices of a single irreducible unitary representation, the relation is: where is the dimension of the representation.    This theorem follows from Schur's lemmas. Let and be inequivalent irreducible unitary representations of dimensions and respectively. Consider an arbitrary matrix , and let where the second equality follows since is unitary. Now multiply by on the left for any : By the rearrangement theorem , multiplying all by does not change the sum over , it simply rearranges the order of the terms in the sum. Thus we get: But then, by Schur's first lemma , and the fact that and are assumed to be inequivalent, we conclude that . Therefore Now we can choose to be any matrix. In particular, we can choose it to be a matrix with zero entries everywhere except in the 'th row and 'th column where it is one. Then we get: for all , which is the first orthogonality relation.  For the second one, we start with the matrix Going through the same steps, we end up with the statement Schur's second lemma now implies that for some complex number . We wrote to remind ourselves that the constant depends on the choice of matrix in the definition of . Thus we have   Next, we need to fix the constants . We take the trace on both sides of the equation. On the left-hand side, we get: On the right-hand side, we get: where is the dimension of the representation. Therefore we conclude that and the relation becomes   To conclude the proof, we choose the matrices as above, with zero entries everywhere except in position , where it is taken to be . Using index notation, if we write the left-hand side as , we can write , and , since the trace is non-zero only if the entry in is on the diagonal. Therefore, we obtain the second orthogonality relation:    The great orthogonality theorem gives orthogonality relations between the matrices of the irreducible representations of any finite group . Those are very useful, as will become even clearer when we introduce characters. But for the moment we can already deduce an immediate consequence of the orthogonality theorem:   The number of irreducible representations of a finite group  A finite group can only have a finite number of inequivalent irreducible representations.    This is clear from the orthogonality theorem. We can think of irreducible representations as giving vectors of matrices  in a vector space of dimension . The theorem tells us that those vectors must be orthogonal. But there are at most orthogonal vectors in a vector space of dimension , and so the number of irreducible representations must be finite. In fact we will calculate the number of irreducible representations for any finite group explicitly when we introduce characters.   "
},
{
  "id": "section-got-2",
  "level": "2",
  "url": "section-got.html#section-got-2",
  "type": "Objectives",
  "number": "2.6",
  "title": "",
  "body": " You should be able to:   Recall, state and prove the great orthogonality theorem.  Deduce immediate consequences of the great orthogonality theorem.   "
},
{
  "id": "theorem-orthogonality",
  "level": "2",
  "url": "section-got.html#theorem-orthogonality",
  "type": "Theorem",
  "number": "2.6.1",
  "title": "The great orthogonality theorem.",
  "body": " The great orthogonality theorem  Let and be two inequivalent irreducible unitary representations of a finite group . Let and denote the matrix elements of the corresponding matrices, for all . Then  For the matrices of a single irreducible unitary representation, the relation is: where is the dimension of the representation.  "
},
{
  "id": "section-got-5",
  "level": "2",
  "url": "section-got.html#section-got-5",
  "type": "Proof",
  "number": "2.6.1",
  "title": "",
  "body": " This theorem follows from Schur's lemmas. Let and be inequivalent irreducible unitary representations of dimensions and respectively. Consider an arbitrary matrix , and let where the second equality follows since is unitary. Now multiply by on the left for any : By the rearrangement theorem , multiplying all by does not change the sum over , it simply rearranges the order of the terms in the sum. Thus we get: But then, by Schur's first lemma , and the fact that and are assumed to be inequivalent, we conclude that . Therefore Now we can choose to be any matrix. In particular, we can choose it to be a matrix with zero entries everywhere except in the 'th row and 'th column where it is one. Then we get: for all , which is the first orthogonality relation.  For the second one, we start with the matrix Going through the same steps, we end up with the statement Schur's second lemma now implies that for some complex number . We wrote to remind ourselves that the constant depends on the choice of matrix in the definition of . Thus we have   Next, we need to fix the constants . We take the trace on both sides of the equation. On the left-hand side, we get: On the right-hand side, we get: where is the dimension of the representation. Therefore we conclude that and the relation becomes   To conclude the proof, we choose the matrices as above, with zero entries everywhere except in position , where it is taken to be . Using index notation, if we write the left-hand side as , we can write , and , since the trace is non-zero only if the entry in is on the diagonal. Therefore, we obtain the second orthogonality relation:   "
},
{
  "id": "section-got-7",
  "level": "2",
  "url": "section-got.html#section-got-7",
  "type": "Theorem",
  "number": "2.6.2",
  "title": "The number of irreducible representations of a finite group.",
  "body": " The number of irreducible representations of a finite group  A finite group can only have a finite number of inequivalent irreducible representations.  "
},
{
  "id": "section-got-8",
  "level": "2",
  "url": "section-got.html#section-got-8",
  "type": "Proof",
  "number": "2.6.2",
  "title": "",
  "body": " This is clear from the orthogonality theorem. We can think of irreducible representations as giving vectors of matrices  in a vector space of dimension . The theorem tells us that those vectors must be orthogonal. But there are at most orthogonal vectors in a vector space of dimension , and so the number of irreducible representations must be finite. In fact we will calculate the number of irreducible representations for any finite group explicitly when we introduce characters.  "
},
{
  "id": "section-characters",
  "level": "1",
  "url": "section-characters.html",
  "type": "Section",
  "number": "2.7",
  "title": "Characters",
  "body": " Characters   You should be able to:   Compute the character of a representation.  Recognize that the character is a function of class.  Calculate the character of direct sum and tensor product representations.    In this section we introduce the notion of the character of a representation. The idea is simple: we take the traces of the matrices in a given representation. Characters will give a clean way of studying and classifying irreducible representations, and determining whether a given representation is reducible or not.   Definition   The character of a representation  Let be a representation of . The character of this representation is given by the map , which assigns to every group element the trace of the corresponding matrix in the representation : If is irreducible, the character is called simple (or irreducible), while it is called compound otherwise. The degree of a character is the dimension of the corresponding representation.     A few simple properties  The first thing to note about characters is that they are the same for all elements that are in the same conjugacy class. This is usually encapsulated in the statement that character is a function of class :   Character is a function of class  The character of a representation is a class function , meaning that all elements of a group belonging to the same conjugacy class have the same character.    Let be conjugate. That is, there exists a such that . Since a representation is a group homomorphism, this means that . Taking the trace, we get where we used the cyclic property of the trace of a product of matrices.   It is also important to note that equivalent representations have the same character:   Equivalent representations have the same character  If and are equivalent representations, then for all .    Two representations and are equivalent if their matrices are related by a similarity transformation . Taking the trace, and using cyclicity again, we get:   What this tells us is that if two representations have different characters, then they must be inequivalent. We will see that the converse statement (that two inequivalent representations must have different characters) follows from the orthogonality theorem.  Another simple property of characters is how they behave for direct sums and tensor products of representations. We will leave the proof of the following lemma as an exercise:   Character of a direct sum and a tensor product  Let and be two representations of . Then   In particular, the character of a semisimple representation can be written as where the are the irreducible representations appearing in the direct sum with multiplicity .   "
},
{
  "id": "section-characters-2",
  "level": "2",
  "url": "section-characters.html#section-characters-2",
  "type": "Objectives",
  "number": "2.7",
  "title": "",
  "body": " You should be able to:   Compute the character of a representation.  Recognize that the character is a function of class.  Calculate the character of direct sum and tensor product representations.   "
},
{
  "id": "section-characters-4-2",
  "level": "2",
  "url": "section-characters.html#section-characters-4-2",
  "type": "Definition",
  "number": "2.7.1",
  "title": "The character of a representation.",
  "body": " The character of a representation  Let be a representation of . The character of this representation is given by the map , which assigns to every group element the trace of the corresponding matrix in the representation : If is irreducible, the character is called simple (or irreducible), while it is called compound otherwise. The degree of a character is the dimension of the corresponding representation.  "
},
{
  "id": "section-characters-5-3",
  "level": "2",
  "url": "section-characters.html#section-characters-5-3",
  "type": "Lemma",
  "number": "2.7.2",
  "title": "Character is a function of class.",
  "body": " Character is a function of class  The character of a representation is a class function , meaning that all elements of a group belonging to the same conjugacy class have the same character.  "
},
{
  "id": "section-characters-5-4",
  "level": "2",
  "url": "section-characters.html#section-characters-5-4",
  "type": "Proof",
  "number": "2.7.2.1",
  "title": "",
  "body": " Let be conjugate. That is, there exists a such that . Since a representation is a group homomorphism, this means that . Taking the trace, we get where we used the cyclic property of the trace of a product of matrices.  "
},
{
  "id": "section-characters-5-6",
  "level": "2",
  "url": "section-characters.html#section-characters-5-6",
  "type": "Lemma",
  "number": "2.7.3",
  "title": "Equivalent representations have the same character.",
  "body": " Equivalent representations have the same character  If and are equivalent representations, then for all .  "
},
{
  "id": "section-characters-5-7",
  "level": "2",
  "url": "section-characters.html#section-characters-5-7",
  "type": "Proof",
  "number": "2.7.2.2",
  "title": "",
  "body": " Two representations and are equivalent if their matrices are related by a similarity transformation . Taking the trace, and using cyclicity again, we get:  "
},
{
  "id": "section-characters-5-10",
  "level": "2",
  "url": "section-characters.html#section-characters-5-10",
  "type": "Lemma",
  "number": "2.7.4",
  "title": "Character of a direct sum and a tensor product.",
  "body": " Character of a direct sum and a tensor product  Let and be two representations of . Then  "
},
{
  "id": "section-characters-orthogonality",
  "level": "1",
  "url": "section-characters-orthogonality.html",
  "type": "Section",
  "number": "2.8",
  "title": "Orthogonality for characters",
  "body": " Orthogonality for characters   You should be able to:   Recall and prove the orthogonality relations for characters.  Calculate the number of irreducible representations of a finite group.  Constrain the dimensions of the irreducible representations of a finite group.  Constrain the character table of a group using orthogonality relations for characters.     Characters are very useful to, indeed, characterize representations. This becomes clear when we state the orthogonality relations in terms of characters. We know that equivalent representations have the same character. We will see that inequivalent representations have different characters, in fact orthogonal.    First orthogonality theorem  Recall that the character of a representation is a complex-valued function . We can think of it as a vector in a -dimensional complex vector space. The standard inner product is then given by  In fact, we can do better. We know that the character is a class function, that is, all group elements in a conjugacy class have the same character. If is the number of conjugacy classes in the group , then we can write where is the number of elements in the 'th conjugacy class, and we use to denote the character of these elements. What this means is that we can think of the characters as vectors in a -dimensional complex vector space. Note that we have reduced the dimension of the vector space from to , the number of conjugacy classes in .  What we will now see is that the simple characters (characters of irreducible representations) are in fact orthogonal vectors. In particular, inequivalent irreducible representations must have different (in fact orthogonal) characters.   Orthogonality of characters  The simple characters of a finite group (the characters of its irreducible unitary representations) are orthogonal: where is zero if and are inequivalent, and one if they are equivalent. Here denotes the number of elements in the 'th conjugacy class.    This is a direct consequence of the great orthogonality theorem . Using the notation (and choosing the matrices of equivalent representations to be identical, which does not change their characters), we can state as We look at the special case with , , and we sum over and . We get: The left-hand side is simply . For the right-hand side, we notice that Therefore    We have shown that the characters are orthogonal vectors in the vector space of class functions, which has dimension , the number of conjugacy classes. It thus follows immediately that:   Upper bound on the number of irreps  The number of inequivalent irreducible representations of a finite group is less than or equal to the number of conjugacy classes.     Second orthogonality theorem  So far we looked at the character of an irreducible representation as a vector in the -dimensional space of class functions. Now we want to look at a different type of orthogonality. Let be the number of irreducible representations of a finite group , which we know is finite and bounded by , and label the irreducible representations as . We denote their characters by . Now, for each conjugacy class , we can think of the as being the components of a vector in the -dimensional vector space of irreducible representations. We can also show that the characters are orthogonal from this point of view.   Orthogonality of characters II  Let be the character of the irreducible representation of a finite group , in the 'th conjugacy class. Then: That is, the characters are orthogonal in the -dimensional vector space of irreducible representations. Here denotes the number of elements in the 'th conjugacy class.   We will skip the proof of this orthogonality theorem.    Some important consequences  A direct consequence of this theorem is that it completely fixes the number of irreducible representations of a finite group :  The number of irreps of a finite group  The number of inequivalent irreducible representations of a finite group is equal to the number of conjugacy classes of the group.  We have already seen that . Since the characters are orthogonal in the vector space of irreducible representations, we also get that . Thus .   It follows from this statement that simple characters form an orthogonal basis on the space of class functions. Thus any class function can be written as a linear combination of simple characters.   Using orthogonality of characters we can also determine the possible dimensions of irreducible representations. Perhaps surprisingly, not only is the number of irreducible representations fixed, but their dimensions are also highly constrained. In other words, for a group of a certain size, its irreducible representations cannot be too large.   Dimensions of irreducible representations  Let be the dimension of the irreducible representation of a finite group . Then where the sum is over all inequivalent irreducible representations of .    This follows from the second orthogonality relation . Set , where the first conjugacy class is identified with the conjugacy class which contains only the identity element. We get:   Using this result, we can prove the converse of , which stated that all irreducible representations of finite abelian groups are one-dimensional.   Irreducible representations of abelian groups  A finite group is abelian if and only if all its irreducible representations are one-dimensional.    We already know that the irreducible representations of a finite abelian group are one-dimensional. We need to show that if a finite group only has one-dimensional irreducible representations, then it is abelian.  Suppose that all irreducible representations are one-dimensional. Then from we get that which means that the number of inequivalent irreducible representations , which is equal to the number of conjugacy classes in , must be equal to the order of the group . In other words, all conjugacy classes of must contain only one element, which implies that the group is abelian.     Character table  The character table of a finite group is a common way of summarizing the characters of the irreducible representations of a finite group . It is very useful in physics, for instance to determine the direct sum decomposition of reducible representations using the decomposition theorem (see ). In fact some textbooks on group theory for physics compile character tables for various groups.  The rows of a character table are labeled by the inequivalent irreducible representations of , while the columns are labeled by the conjugacy classes of . Since the number of inequivalent irreducible representations is equal to the number of conjugacy classes, the character table is always square. Each entry in the table gives the character of the given irreducible representation in the corresponding conjugacy class. Orthogonality relations between characters are very useful to fill in the character table of a given group, even without knowing all details of its irreducible representations. We will see how this goes in the example of shortly (see ).   "
},
{
  "id": "section-characters-orthogonality-2",
  "level": "2",
  "url": "section-characters-orthogonality.html#section-characters-orthogonality-2",
  "type": "Objectives",
  "number": "2.8",
  "title": "",
  "body": " You should be able to:   Recall and prove the orthogonality relations for characters.  Calculate the number of irreducible representations of a finite group.  Constrain the dimensions of the irreducible representations of a finite group.  Constrain the character table of a group using orthogonality relations for characters.   "
},
{
  "id": "theorem-orthogonality-characters-one",
  "level": "2",
  "url": "section-characters-orthogonality.html#theorem-orthogonality-characters-one",
  "type": "Theorem",
  "number": "2.8.1",
  "title": "Orthogonality of characters.",
  "body": " Orthogonality of characters  The simple characters of a finite group (the characters of its irreducible unitary representations) are orthogonal: where is zero if and are inequivalent, and one if they are equivalent. Here denotes the number of elements in the 'th conjugacy class.  "
},
{
  "id": "section-characters-orthogonality-4-6",
  "level": "2",
  "url": "section-characters-orthogonality.html#section-characters-orthogonality-4-6",
  "type": "Proof",
  "number": "2.8.1.1",
  "title": "",
  "body": " This is a direct consequence of the great orthogonality theorem . Using the notation (and choosing the matrices of equivalent representations to be identical, which does not change their characters), we can state as We look at the special case with , , and we sum over and . We get: The left-hand side is simply . For the right-hand side, we notice that Therefore   "
},
{
  "id": "section-characters-orthogonality-4-8",
  "level": "2",
  "url": "section-characters-orthogonality.html#section-characters-orthogonality-4-8",
  "type": "Corollary",
  "number": "2.8.2",
  "title": "Upper bound on the number of irreps.",
  "body": " Upper bound on the number of irreps  The number of inequivalent irreducible representations of a finite group is less than or equal to the number of conjugacy classes.  "
},
{
  "id": "theorem-orthogonality-characters-two",
  "level": "2",
  "url": "section-characters-orthogonality.html#theorem-orthogonality-characters-two",
  "type": "Theorem",
  "number": "2.8.3",
  "title": "Orthogonality of characters II.",
  "body": " Orthogonality of characters II  Let be the character of the irreducible representation of a finite group , in the 'th conjugacy class. Then: That is, the characters are orthogonal in the -dimensional vector space of irreducible representations. Here denotes the number of elements in the 'th conjugacy class.  "
},
{
  "id": "theorem-number-of-irreps",
  "level": "2",
  "url": "section-characters-orthogonality.html#theorem-number-of-irreps",
  "type": "Theorem",
  "number": "2.8.4",
  "title": "The number of irreps of a finite group.",
  "body": "The number of irreps of a finite group  The number of inequivalent irreducible representations of a finite group is equal to the number of conjugacy classes of the group. "
},
{
  "id": "section-characters-orthogonality-6-4",
  "level": "2",
  "url": "section-characters-orthogonality.html#section-characters-orthogonality-6-4",
  "type": "Proof",
  "number": "2.8.3.1",
  "title": "",
  "body": "We have already seen that . Since the characters are orthogonal in the vector space of irreducible representations, we also get that . Thus . "
},
{
  "id": "section-characters-orthogonality-6-5",
  "level": "2",
  "url": "section-characters-orthogonality.html#section-characters-orthogonality-6-5",
  "type": "Remark",
  "number": "2.8.5",
  "title": "",
  "body": " It follows from this statement that simple characters form an orthogonal basis on the space of class functions. Thus any class function can be written as a linear combination of simple characters.  "
},
{
  "id": "theorem-dimensions-irreducible",
  "level": "2",
  "url": "section-characters-orthogonality.html#theorem-dimensions-irreducible",
  "type": "Theorem",
  "number": "2.8.6",
  "title": "Dimensions of irreducible representations.",
  "body": " Dimensions of irreducible representations  Let be the dimension of the irreducible representation of a finite group . Then where the sum is over all inequivalent irreducible representations of .  "
},
{
  "id": "section-characters-orthogonality-6-8",
  "level": "2",
  "url": "section-characters-orthogonality.html#section-characters-orthogonality-6-8",
  "type": "Proof",
  "number": "2.8.3.2",
  "title": "",
  "body": " This follows from the second orthogonality relation . Set , where the first conjugacy class is identified with the conjugacy class which contains only the identity element. We get:  "
},
{
  "id": "section-characters-orthogonality-6-10",
  "level": "2",
  "url": "section-characters-orthogonality.html#section-characters-orthogonality-6-10",
  "type": "Theorem",
  "number": "2.8.7",
  "title": "Irreducible representations of abelian groups.",
  "body": " Irreducible representations of abelian groups  A finite group is abelian if and only if all its irreducible representations are one-dimensional.  "
},
{
  "id": "section-characters-orthogonality-6-11",
  "level": "2",
  "url": "section-characters-orthogonality.html#section-characters-orthogonality-6-11",
  "type": "Proof",
  "number": "2.8.3.3",
  "title": "",
  "body": " We already know that the irreducible representations of a finite abelian group are one-dimensional. We need to show that if a finite group only has one-dimensional irreducible representations, then it is abelian.  Suppose that all irreducible representations are one-dimensional. Then from we get that which means that the number of inequivalent irreducible representations , which is equal to the number of conjugacy classes in , must be equal to the order of the group . In other words, all conjugacy classes of must contain only one element, which implies that the group is abelian.  "
},
{
  "id": "section-reducibility-decomposition",
  "level": "1",
  "url": "section-reducibility-decomposition.html",
  "type": "Section",
  "number": "2.9",
  "title": "Reducibility and decomposition",
  "body": " Reducibility and decomposition   You should be able to:   Use the decomposition theorem to calculate the direct sum decomposition of a reducible representation.  Use the character of a representation to determine whether it is reducible or not.     In the previous section we used characters to characterize inequivalent irreducible representations of finite groups. We found that the number of inequivalent irreducible representations of is equal to the number of conjugacy classes in , and that the dimensions of the irreducible representations are constrained by the order of . We saw that the orthogonality relations for characters can be neatly encoded in terms of a character table.  In this section we show how characters can also be used to study whether a given representation is reducible or not: the so-called reducibility criterion . In the case of a reducible (semisimple) representation, we also study how characters can be used to find the decomposition of the representation as a direct sum of irreducible representations: the so-called decomposition theorem .    A criterion for reducibility  Using orthogonality of characters we can find a simple criterion to determine whether a representation is reducible or not.  Let be a semisimple representation. It can be decomposed as a sum of irreducible representations where is an integer that denotes the number of times that appears in the decomposition. Taking the trace, we get a similar relation for the characters: Therefore, the character of a semisimple representation is a linear combination of simple characters with non-negative coefficients. (Any class function can be written as a linear combination of simple characters, but what is special here is that the coefficients are non-negative.)  A semisimple representation will then be irreducible if and only if only one of the coefficients is non-zero and equal to one. Our goal is to find a simple criterion in terms of the characters of a representation to determine when this is the case, without first having to calculate the explicit direct sum decomposition of the representation.   Criterion for reducibility  A representation of a finite group is irreducible if and only if where is the number of elements in the 'th conjugacy class. If it is reducible, then    As explained above, the characters of a semisimple representation are a linear combination of simple characters with non-negative coefficients: The representation is irreducible if and only if only one of the coefficients is non-zero and equal to one.  Taking the complex conjugate we also have We take the product of these two equations, multiply by (the number of elements in the 'th conjugacy class), and sum over . We get: where we used the first orthogonality theorem . In particular, is irreducible if and only if all are zero except one that is equal to one, so we get that it is irreducible if and only if It thus follows that it is reducible if and only if      The decomposition theorem  We now introduce the decomposition theorem, which gives us a way of determining the irreducible representations that appear in the direct sum decomposition of a semisimple representation. The decomposition theorem uses orthogonality of characters to determine the coefficients in the decomposition.   The decomposition theorem  Given a semisimple representation of a finite group with characters , where indexes the conjugacy classes of , the coefficients in the direct sum decomposition are given by where is the number of elements in the 'th conjugacy class, and are the characters of the irreducible representation .    We know that We multiply by and sum over . We get: where we used the first orthogonality theorem . Therefore    The decomposition theorem is useful to determine the direct sum decomposition of reducible representations. If one knows the characters of all irreducible representations of a given group, then calculating the coefficients of the decomposition of a reducible representation becomes a simple algebraic calculation.   "
},
{
  "id": "section-reducibility-decomposition-2",
  "level": "2",
  "url": "section-reducibility-decomposition.html#section-reducibility-decomposition-2",
  "type": "Objectives",
  "number": "2.9",
  "title": "",
  "body": " You should be able to:   Use the decomposition theorem to calculate the direct sum decomposition of a reducible representation.  Use the character of a representation to determine whether it is reducible or not.   "
},
{
  "id": "theorem-reducibility-criterion",
  "level": "2",
  "url": "section-reducibility-decomposition.html#theorem-reducibility-criterion",
  "type": "Theorem",
  "number": "2.9.1",
  "title": "Criterion for reducibility.",
  "body": " Criterion for reducibility  A representation of a finite group is irreducible if and only if where is the number of elements in the 'th conjugacy class. If it is reducible, then  "
},
{
  "id": "subection-criterion-reducibility-6",
  "level": "2",
  "url": "section-reducibility-decomposition.html#subection-criterion-reducibility-6",
  "type": "Proof",
  "number": "2.9.1.1",
  "title": "",
  "body": " As explained above, the characters of a semisimple representation are a linear combination of simple characters with non-negative coefficients: The representation is irreducible if and only if only one of the coefficients is non-zero and equal to one.  Taking the complex conjugate we also have We take the product of these two equations, multiply by (the number of elements in the 'th conjugacy class), and sum over . We get: where we used the first orthogonality theorem . In particular, is irreducible if and only if all are zero except one that is equal to one, so we get that it is irreducible if and only if It thus follows that it is reducible if and only if   "
},
{
  "id": "theorem-decomposition",
  "level": "2",
  "url": "section-reducibility-decomposition.html#theorem-decomposition",
  "type": "Theorem",
  "number": "2.9.2",
  "title": "The decomposition theorem.",
  "body": " The decomposition theorem  Given a semisimple representation of a finite group with characters , where indexes the conjugacy classes of , the coefficients in the direct sum decomposition are given by where is the number of elements in the 'th conjugacy class, and are the characters of the irreducible representation .  "
},
{
  "id": "subsection-decomposition-4",
  "level": "2",
  "url": "section-reducibility-decomposition.html#subsection-decomposition-4",
  "type": "Proof",
  "number": "2.9.2.1",
  "title": "",
  "body": " We know that We multiply by and sum over . We get: where we used the first orthogonality theorem . Therefore   "
},
{
  "id": "section-example-S3",
  "level": "1",
  "url": "section-example-S3.html",
  "type": "Section",
  "number": "2.10",
  "title": "An example: <span class=\"process-math\">\\(S_3\\)<\/span>",
  "body": " An example:   You should be able to:   Apply the orthogonality theorems to calculate the character table of a finite group.  Apply the reducibility criterion to find whether a representation is reducible.  Apply the decomposition theorem to calculate the direct sum decomposition of a reducible representation.     Let us now study representations of our favourite symmetric group using all that we have seen about characters. This should make the various theorems and constructions more explicit.    The character table  First, recall that is the group of permutations of three objects. It has six elements. They are split into three conjugacy classes, corresponding to the three possible cycle structures. There is one permutation with three one-cycles (the identity permutation); 3 permutations with one two-cycle and one one-cycle (the transpositions); and 2 permutations with a three-cycle (the cyclic permutations of length 3). Let us denote the corresponding conjugacy classes as , and , with number of elements respectively , and .  Since the number of inequivalent irreducible representations is equal to the number of conjugacy classes ( ), we know that has three inequivalent irreducible representations. Let us denote those by with We have already found two of them: the identity representation ( ) and the parity representation ( ), which are both one-dimensional. We do not know yet the third one.  From , we know that the dimensions of the three irreducible representations must satisfy the equation The only possibility is that two of the representations are one-dimensional (we know them already), and the third one is two-dimensional.  Even if we do not know the third two-dimensional irreducible representation explicitly, we can still construct the character table of using orthogonality of characters. The character table should look like:   Constructing the character table for                             We have already filled many entries, and left two unknowns ( and ), which we will determine shortly. The first column is given by the trace of the matrices corresponding to the identity element of the group, which are just identity matrices. So these entries are just the dimensions of the representations. This is true in general: the first column is always given by the dimensions of the representations.  The first row corresponds to the identity representation, which assigns 1 to all group elements. So the characters are always 1.  The second row corresponds to the parity representation, which assigns 1 to even permutations and -1 to odd permutations. The permutations in the conjugacy classes and are even, while those in are odd, so we can fill the second row appropriately.  There are two entries left, and . To find them, we use orthogonality of characters. We will use orthogonality of columns, which is just the statement of the second orthogonality relation . This relation says that Applying this to the first and second conjugacy classes (the first and second columns), that is, setting and , the right-hand side becomes zero, and we get: Therefore . Similarly, using the first and third columns ( and ), we get: that is . We have thus completed the character table of :   The character table for                             For fun we can check that the other orthogonality relations are also satisfied. For instance, sticking with the second orthogonality relation , but applying it to the third column ( ), we get: which is indeed true.  The first orthogonality relation corresponds to orthogonality between rows. Recall that it says that: For instance, using it for the second and third irreducible representations ( and ), we get: which is indeed correct. Applying it to the third row ( ), we get: which is again correct. Orthogonality relations are indeed satisfied!  We can also check that the reducibility criterion is satisfied for the irreducible representations. For instance, looking at the two-dimensional irreducible representation , we get: which is indeed equal to , therefore the representation is irreducible, as we know. In fact, we know this two-dimensional irreducible representation of very well: it is the two-dimensional representation constructed from symmetries of the equilateral triangle in . Indeed, one can check that the characters of this representation match with the third row of the character table for .    The decomposition theorem  Let us now study the reducibility criterion and decomposition theorem. Let us consider the three-dimensional permutation representation of from . Writing down the matrices explicitly, it is easy to calculate the characters by taking the traces. The trace of the identity matrix is 3; the trace of the three matrices corresponding to the transpositions is 1; and the trace of the two matrices corresponding to the cyclic permutations is 0. Thus, the characters of are:   Let us first show that this representation is reducible (we already know that since has only three irreducible representations of dimensions 1, 1 and 2.) We use the reducibility criterion . We calculate: which is certainly greater than . Thus the representation is reducible, as expected.  We now want to find its direct sum decomposition. Recall the decomposition theorem . If we write the direct sum decomposition as then the coefficients are given by Let us calculate these coefficients using the character table . We get: We thus obtain the direct sum decomposition: What this means is that the three-dimensional permutation representation of is equivalent to the direct sum of the trivial one-dimensional representation , and the two-dimensional irreducible representation . This is something that you could show explicitly by finding a similarity transformation that brings all six matrices in block diagonal form. But you see how much faster this was using characters! No need to find similarity transformations, only simple algebraic calculations are needed! Characters are really awesome!   "
},
{
  "id": "section-example-S3-2",
  "level": "2",
  "url": "section-example-S3.html#section-example-S3-2",
  "type": "Objectives",
  "number": "2.10",
  "title": "",
  "body": " You should be able to:   Apply the orthogonality theorems to calculate the character table of a finite group.  Apply the reducibility criterion to find whether a representation is reducible.  Apply the decomposition theorem to calculate the direct sum decomposition of a reducible representation.   "
},
{
  "id": "section-example-S3-4-6",
  "level": "2",
  "url": "section-example-S3.html#section-example-S3-4-6",
  "type": "Table",
  "number": "2.10.1",
  "title": "Constructing the character table for <span class=\"process-math\">\\(S_3\\)<\/span>",
  "body": " Constructing the character table for                            "
},
{
  "id": "table-character-S3",
  "level": "2",
  "url": "section-example-S3.html#table-character-S3",
  "type": "Table",
  "number": "2.10.2",
  "title": "The character table for <span class=\"process-math\">\\(S_3\\)<\/span>",
  "body": " The character table for                            "
},
{
  "id": "section-regular",
  "level": "1",
  "url": "section-regular.html",
  "type": "Section",
  "number": "2.11",
  "title": "An example: the regular representation",
  "body": " An example: the regular representation   You should be able to:   Find the characters and the direct sum decomposition of the regular representation of any finite group.    As a last example in this section, let us study the regular representation for any finite group, which was introduced in . Recall that the regular representation is defined using Cayley's theorem. We think of a finite group of order as a subgroup of , and keep only the matrices of the -dimensional permutation representation of that correspond to the elements of the subgroup to obtain the regular representation of . Thus the regular representation is an -dimensional representation.  It turns out that for any finite group , the characters of the regular representation are very easy to compute. First, the matrix corresponding to the identity element is the identity matrix, thus its trace is , the dimension of the representation. What is the trace of the matrices corresponding to the other group elements in ? Recall from Cayley's theorem that one defines the mapping by looking at the permutations of the group elements corresponding to the rows of the multiplication table. But by the rearrangement theorem , we know that each row must permute every single element (no element can be left fixed, since they cannot appear twice in the same column in the multiplication table). Thus, the corresponding -dimensional permutation matrices will necessarily only have zeroes on the diagonal (otherwise it would leave some elements fixed). Their traces are then necessarily zero!  Therefore we conclude that for any finite group of order , its -dimensional regular representation will have characters for the conjugacy class containing the identity element and for all other conjugacy classes .  With this we can show that for all finite groups with the regular representation is reducible. Indeed, by the reducibility criterion , we get: which is certainly for all .  We can also find its decomposition into a direct sum of irreducible representations for all finite groups! Recall from the decomposition theorem that, if we write the decomposition as the coefficients are given by In the case of the regular representation of a group of order , since the only non-vanishing character is , for any we calculate: But for any irreducible representation, the character of the identity element is the trace of the identity matrix, which is just the dimension of the representation: Therefore , for all irreducible representations!  Therefore for any finite group the regular representation decomposes as the direct sum of irreducible representations: whose coefficients are precisely the dimensions of the irreducible representations! In other words, in the decomposition each irreducible representation appears exactly the same number of times as its dimension. Isn't that cool?  For instance, the six-dimensional regular representation of has a direct sum decomposition: where as before is the one-dimensional identity representation, is the one-dimensional parity representation, and is the two-dimensional irreducible representation of (since the latter is two-dimensional it appears twice in the decomposition of the regular representation).   The existence of the regular representation for all finite groups also provides a simple proof of about the dimensions of irreducible representations of finite groups. Indeed, the regular representation is -dimensional, where , and is equivalent to a block diagonal matrix with blocks of size , where is the dimension of the irreducible representation , and such that each block appears exactly times. Thus, simply comparing the dimension of the matrices, we conclude directly that   "
},
{
  "id": "section-regular-2",
  "level": "2",
  "url": "section-regular.html#section-regular-2",
  "type": "Objectives",
  "number": "2.11",
  "title": "",
  "body": " You should be able to:   Find the characters and the direct sum decomposition of the regular representation of any finite group.   "
},
{
  "id": "section-regular-10",
  "level": "2",
  "url": "section-regular.html#section-regular-10",
  "type": "Remark",
  "number": "2.11.1",
  "title": "",
  "body": " The existence of the regular representation for all finite groups also provides a simple proof of about the dimensions of irreducible representations of finite groups. Indeed, the regular representation is -dimensional, where , and is equivalent to a block diagonal matrix with blocks of size , where is the dimension of the irreducible representation , and such that each block appears exactly times. Thus, simply comparing the dimension of the matrices, we conclude directly that  "
},
{
  "id": "section-real-complex",
  "level": "1",
  "url": "section-real-complex.html",
  "type": "Section",
  "number": "2.12",
  "title": "Real, pseudoreal and complex representations",
  "body": " Real, pseudoreal and complex representations   You should be able to:   Determine whether a given representation is real, pseudoreal or complex.     In this course we focus on group representations on complex vector spaces. However, sometimes such a representation may be real, just like complex numbers may be real. So a natural question is: given a representation on a complex vector space, can we determine easily when a representation is real or not?  First, how do we know whether a complex number is actually real? Well, it is easy, you look at it, and see whether its imaginary part is zero! More precisely, the statement is that is real if and only if , that is, is equal to its complex conjugate, which means that its imaginary part vanishes.  We can do the same thing with matrices. We say that a matrix is real if and only if . Note that this is really the complex conjugate, not the complex conjugate transpose. So this means that all the matrix entries are real numbers.  Now what about representations? When is a representation real? This is of great interest in physics; for instance, once one understands particles in terms of representations, then anti-particles transform in the complex conjugate representations. So understanding the relation between a representation and its complex conjugate is crucial.    Real, pseudoreal and complex  Let be a representation of a group on a complex vector space . Let us first define the complex conjugate representation.   Complex conjugate representation  Let be a representation of a group on a complex vector space . Then , which is obtained by taking the complex conjugate matrices , is also a representation , and is called the complex conjugate representation . Note that its characters are .    If is a group homomorphism, then for any . Taking the complex conjugate of the matrices, , and hence is also a group homomorphism.   We would like to say that a representation is real if the entries of the corresponding matrices are real numbers. Or, more precisely, the matrices should be equivalent (by a similarity transformation) to matrices with only real numbers. We would also like to translate this condition into the statement that a real representation is equivalent to its complex conjugate. But this is subtle; real representations are indeed equivalent to their complex conjugate, but the converse is not true. Let us be a little more careful.   Complex representations  We say that is complex if it is not equivalent to its complex conjugate representation . We say that it is non-complex otherwise. That is, is non-complex if there exists a matrix such that for all ,    In terms of characters, it follows that if the characters are complex, i.e. not equal to their complex conjugate, then is complex. For finite groups the converse is also true: if the characters are real, then and have the same characters, and hence they are equivalent. Note however that this does not mean that is equivalent to a representation whose matrices only have real entries, as we will now see.   We now show that we can divide non-complex representations further, when we focus on irreducible representations. We first need a lemma that tells us there are only two types of possible similarity transformations between an irreducible representation and its complex conjugate.   Symmetric or anti-symmetric  Let be a non-complex unitary irreducible representation of a group on a complex vector space . Thus is equivalent to : for some matrix . Then is either a symmetric matrix or an anti-symmetric matrix.    We start with . We take the transpose, to get: Since is unitary, the left-hand side is equal to . Thus we get: which shows that and are related. Now this equality is true for any , so we can write it for instead of . We get: But and hence, substituting back, What this means is that commutes with all matrices of an irreducible representation. By Schur's lemma , we know that for some . Thus . This means that and hence . It follows that , that is, it is either symmetric or anti-symmetric.    Real and pseudoreal representations  Let be a non-complex unitary irreducible representation of a group on a complex vector space . Thus is equivalent to : for some matrix . We say that is real if is symmetric, and pseudoreal if is anti-symmetric.   Now if a representation is given by matrices that only have real entries, then it is certainly real according to our definition, since can be taken to be the identity matrix. But is it true that all real representations are equivalent to representations with matrices that only have real entries? This is what we show next.  Real is real  A real irreducible unitary representation is equivalent to a representation whose matrices only have real entries.    First, we notice that the similarity transformation can be taken to be unitary. Indeed, since , we have and so . We can then calculate: since is unitary. Thus . It follows that commutes with all , and hence by Schur's lemma , we know that for some .  But the similarity transformation is defined only up to overall rescaling (and it is non-zero), so we can choose an appropriate rescaling so that , that is, it is unitary.  Now that we know that is unitary, we can prove the lemma. We assume that the representation is real, so that is a symmetric unitary matrix. One can show that any symmetric unitary matrix can be written as for some unitary symmetric matrix (proof left as exercise). Thus becomes . We multiply by on the left and on the right to get: Using the fact that is unitary symmetric, we have , and . So we can write: It thus follows that has only real entries, thus is equivalent to a representation with only real entries.     The Frobenius-Schur indicator  We have now defined when an irreducible representation on a complex vector space is real, pseudoreal, or complex. We understand that a real representation is equivalent to a representation whose matrices only have real entries. But in general, the representation may not be given in this form. How do we determine whether an irreducible representation is real, pseudoreal or complex?  Fortunately there is a neat criterion, known as the Frobenius-Schur indicator, which uses our beloved characters. Here goes!   The Frobenius-Schur indicator  Let be an irreducible unitary representation of a finite group , and define the Frobenius-Schur indicator as . Then    We will leave the proof as an exercise.  Prove .  So to determine whether an irreducible representation is real, pseudoreal or complex, we simply need to evaluate the Frobenius-Schur indicator. We also note here that if and are in the same conjugacy class, then and also are; thus is also a class function, and the Frobenius-Schur indicator could be written as a sum over conjugacy classes.   The classification into real, pseudoreal and complex irreducible representations also holds for compact groups. Moreover, those can be distinguished using the Frobenius-Schur indicator as above, but with the sum replaced by an integral over the compact group.    Irreducible representations of  As an example, let us look at the irreducible representations of , as studied in . To evaluate the Frobenius-Schur indicator we will need the square of the group elements. We note that the square of the identity is still the identity. As for the transpositions (conjugacy class ), their square is the identity. For the cyclic permutations (conjugacy class ), we calculate. Take for instance . The square is , and hence it is still a cyclic permutation of length three. Thus the squares of elements in the conjugacy class are still in .  Let us now determine whether the irreducible representations are real, pseudoreal or complex. First, the two one-dimensional representations are manifestly real, since they map all group elements to real numbers. Let us, for fun, evaluate the Frobenius-Schur indicator for these two representations.  For the trivial representation, we get: and hence the representation is real, as expected (this is obviously always the case for the trivial representation).  For the non-trivial one-dimensional representation (using the notation in ), the sum is: and hence this representation is also real, as expected.  Finally, we look at the two-dimensional representation. We get: and thus this representation is also real! This is interesting, because depending on how you think about these matrices, they may be written as matrices with complex entries. But in fact in we had already seen one way to write these matrices with real entries, and thus the representation must be real indeed.    The two-dimensional representation of the quaternion group  Let us now look at the two-dimensional representation of the quaternion group given in . First, we should check that it is irreducible. Using the criterion for irreducibility , and calculating the traces of the matrices, we get: which is the order of the quaternion group. Thus it is irreducible. It is the only irreducible representation of dimension greater than one for the quaternion group.  Let us determine whether it is real, pseudoreal or complex. First, we note that for the quaternion group, and of course . Thus the Frobenius-Schur indicator evaluates to: We thus conclude that this representation is pseudoreal. That is, it is equivalent to its complex conjugate, but the similarity transformation involves an anti-symmetric matrix. This is an example where all the characters of the representation are real, but the representation is not, it is pseudoreal instead. In particular, the matrices cannot be brought into matrices with only real entries by a similarity transformation.    The cyclic group  As a last example, let us look at the one-dimensional representation of the cyclic group given by the complex numbers We calculate the square of the elements. We get that and . Thus the Frobenius-Schur indicator is: and hence the representation is complex, as expected.    "
},
{
  "id": "section-real-complex-2",
  "level": "2",
  "url": "section-real-complex.html#section-real-complex-2",
  "type": "Objectives",
  "number": "2.12",
  "title": "",
  "body": " You should be able to:   Determine whether a given representation is real, pseudoreal or complex.   "
},
{
  "id": "section-real-complex-4-3",
  "level": "2",
  "url": "section-real-complex.html#section-real-complex-4-3",
  "type": "Lemma",
  "number": "2.12.1",
  "title": "Complex conjugate representation.",
  "body": " Complex conjugate representation  Let be a representation of a group on a complex vector space . Then , which is obtained by taking the complex conjugate matrices , is also a representation , and is called the complex conjugate representation . Note that its characters are .  "
},
{
  "id": "section-real-complex-4-4",
  "level": "2",
  "url": "section-real-complex.html#section-real-complex-4-4",
  "type": "Proof",
  "number": "2.12.1.1",
  "title": "",
  "body": " If is a group homomorphism, then for any . Taking the complex conjugate of the matrices, , and hence is also a group homomorphism.  "
},
{
  "id": "section-real-complex-4-6",
  "level": "2",
  "url": "section-real-complex.html#section-real-complex-4-6",
  "type": "Definition",
  "number": "2.12.2",
  "title": "Complex representations.",
  "body": " Complex representations  We say that is complex if it is not equivalent to its complex conjugate representation . We say that it is non-complex otherwise. That is, is non-complex if there exists a matrix such that for all ,  "
},
{
  "id": "section-real-complex-4-7",
  "level": "2",
  "url": "section-real-complex.html#section-real-complex-4-7",
  "type": "Remark",
  "number": "2.12.3",
  "title": "",
  "body": " In terms of characters, it follows that if the characters are complex, i.e. not equal to their complex conjugate, then is complex. For finite groups the converse is also true: if the characters are real, then and have the same characters, and hence they are equivalent. Note however that this does not mean that is equivalent to a representation whose matrices only have real entries, as we will now see.  "
},
{
  "id": "section-real-complex-4-9",
  "level": "2",
  "url": "section-real-complex.html#section-real-complex-4-9",
  "type": "Lemma",
  "number": "2.12.4",
  "title": "Symmetric or anti-symmetric.",
  "body": " Symmetric or anti-symmetric  Let be a non-complex unitary irreducible representation of a group on a complex vector space . Thus is equivalent to : for some matrix . Then is either a symmetric matrix or an anti-symmetric matrix.  "
},
{
  "id": "section-real-complex-4-10",
  "level": "2",
  "url": "section-real-complex.html#section-real-complex-4-10",
  "type": "Proof",
  "number": "2.12.1.2",
  "title": "",
  "body": " We start with . We take the transpose, to get: Since is unitary, the left-hand side is equal to . Thus we get: which shows that and are related. Now this equality is true for any , so we can write it for instead of . We get: But and hence, substituting back, What this means is that commutes with all matrices of an irreducible representation. By Schur's lemma , we know that for some . Thus . This means that and hence . It follows that , that is, it is either symmetric or anti-symmetric.  "
},
{
  "id": "section-real-complex-4-11",
  "level": "2",
  "url": "section-real-complex.html#section-real-complex-4-11",
  "type": "Definition",
  "number": "2.12.5",
  "title": "Real and pseudoreal representations.",
  "body": " Real and pseudoreal representations  Let be a non-complex unitary irreducible representation of a group on a complex vector space . Thus is equivalent to : for some matrix . We say that is real if is symmetric, and pseudoreal if is anti-symmetric.  "
},
{
  "id": "section-real-complex-4-13",
  "level": "2",
  "url": "section-real-complex.html#section-real-complex-4-13",
  "type": "Lemma",
  "number": "2.12.6",
  "title": "Real is real.",
  "body": "Real is real  A real irreducible unitary representation is equivalent to a representation whose matrices only have real entries.  "
},
{
  "id": "section-real-complex-4-14",
  "level": "2",
  "url": "section-real-complex.html#section-real-complex-4-14",
  "type": "Proof",
  "number": "2.12.1.3",
  "title": "",
  "body": " First, we notice that the similarity transformation can be taken to be unitary. Indeed, since , we have and so . We can then calculate: since is unitary. Thus . It follows that commutes with all , and hence by Schur's lemma , we know that for some .  But the similarity transformation is defined only up to overall rescaling (and it is non-zero), so we can choose an appropriate rescaling so that , that is, it is unitary.  Now that we know that is unitary, we can prove the lemma. We assume that the representation is real, so that is a symmetric unitary matrix. One can show that any symmetric unitary matrix can be written as for some unitary symmetric matrix (proof left as exercise). Thus becomes . We multiply by on the left and on the right to get: Using the fact that is unitary symmetric, we have , and . So we can write: It thus follows that has only real entries, thus is equivalent to a representation with only real entries.  "
},
{
  "id": "theorem-frobenius-schur",
  "level": "2",
  "url": "section-real-complex.html#theorem-frobenius-schur",
  "type": "Theorem",
  "number": "2.12.7",
  "title": "The Frobenius-Schur indicator.",
  "body": " The Frobenius-Schur indicator  Let be an irreducible unitary representation of a finite group , and define the Frobenius-Schur indicator as . Then   "
},
{
  "id": "section-real-complex-5-6",
  "level": "2",
  "url": "section-real-complex.html#section-real-complex-5-6",
  "type": "Checkpoint",
  "number": "2.12.8",
  "title": "",
  "body": "Prove . "
},
{
  "id": "section-real-complex-5-8",
  "level": "2",
  "url": "section-real-complex.html#section-real-complex-5-8",
  "type": "Remark",
  "number": "2.12.9",
  "title": "",
  "body": " The classification into real, pseudoreal and complex irreducible representations also holds for compact groups. Moreover, those can be distinguished using the Frobenius-Schur indicator as above, but with the sum replaced by an integral over the compact group.  "
},
{
  "id": "section-real-complex-5-9",
  "level": "2",
  "url": "section-real-complex.html#section-real-complex-5-9",
  "type": "Example",
  "number": "2.12.10",
  "title": "Irreducible representations of <span class=\"process-math\">\\(S_3\\)<\/span>.",
  "body": " Irreducible representations of  As an example, let us look at the irreducible representations of , as studied in . To evaluate the Frobenius-Schur indicator we will need the square of the group elements. We note that the square of the identity is still the identity. As for the transpositions (conjugacy class ), their square is the identity. For the cyclic permutations (conjugacy class ), we calculate. Take for instance . The square is , and hence it is still a cyclic permutation of length three. Thus the squares of elements in the conjugacy class are still in .  Let us now determine whether the irreducible representations are real, pseudoreal or complex. First, the two one-dimensional representations are manifestly real, since they map all group elements to real numbers. Let us, for fun, evaluate the Frobenius-Schur indicator for these two representations.  For the trivial representation, we get: and hence the representation is real, as expected (this is obviously always the case for the trivial representation).  For the non-trivial one-dimensional representation (using the notation in ), the sum is: and hence this representation is also real, as expected.  Finally, we look at the two-dimensional representation. We get: and thus this representation is also real! This is interesting, because depending on how you think about these matrices, they may be written as matrices with complex entries. But in fact in we had already seen one way to write these matrices with real entries, and thus the representation must be real indeed.  "
},
{
  "id": "section-real-complex-5-10",
  "level": "2",
  "url": "section-real-complex.html#section-real-complex-5-10",
  "type": "Example",
  "number": "2.12.11",
  "title": "The two-dimensional representation of the quaternion group.",
  "body": " The two-dimensional representation of the quaternion group  Let us now look at the two-dimensional representation of the quaternion group given in . First, we should check that it is irreducible. Using the criterion for irreducibility , and calculating the traces of the matrices, we get: which is the order of the quaternion group. Thus it is irreducible. It is the only irreducible representation of dimension greater than one for the quaternion group.  Let us determine whether it is real, pseudoreal or complex. First, we note that for the quaternion group, and of course . Thus the Frobenius-Schur indicator evaluates to: We thus conclude that this representation is pseudoreal. That is, it is equivalent to its complex conjugate, but the similarity transformation involves an anti-symmetric matrix. This is an example where all the characters of the representation are real, but the representation is not, it is pseudoreal instead. In particular, the matrices cannot be brought into matrices with only real entries by a similarity transformation.  "
},
{
  "id": "section-real-complex-5-11",
  "level": "2",
  "url": "section-real-complex.html#section-real-complex-5-11",
  "type": "Example",
  "number": "2.12.12",
  "title": "The cyclic group <span class=\"process-math\">\\(\\mathbb{Z}_4\\)<\/span>.",
  "body": " The cyclic group  As a last example, let us look at the one-dimensional representation of the cyclic group given by the complex numbers We calculate the square of the elements. We get that and . Thus the Frobenius-Schur indicator is: and hence the representation is complex, as expected.  "
},
{
  "id": "section-crystallography",
  "level": "1",
  "url": "section-crystallography.html",
  "type": "Section",
  "number": "3.1",
  "title": "Crystallography",
  "body": " Crystallography   You should be able to:   Define what point and space groups are.  Prove the crystallographic restriction theorem.     Group theory is really all about symmetries. In this section we will see how group theory can be applied to study objects with symmetries, such as molecules and crystals. We will see that symmetries are highly constraining, and that studying symmetries of physical objects such as crystals gives rise to highly non-trivial, and perhaps unexpected, results.  One should note that there is extensive literature on this subject, in fact there are whole books dedicated to the study of symmetries of crystals. Physicists and chemists have invented their own notation to denote the symmetry groups, and reading through this literature can quickly become confusing and even overwhelming. So what we will do here is just quickly go through some of the basic results that highlight how group theory is useful to understand the physics and chemistry of crystals.    Point groups   Definition  The starting point of the discussion involves the definition of point groups . Point groups are groups of geometric symmetries (or isometries) of objects that fix a point (usually set to be the origin of the coordinate system). The dihedral groups that we have encountered previously are examples of discrete point groups in two dimensions.  One can think of point groups in dimensions as being subgroups of the orthogonal group . Roughly speaking, the elements of point groups correspond to the symmetry operations of rotations, reflections, and improper rotations (i.e. elements with determinant equal to ). There are infinite point groups (as an example, think of the group generated by a rotation in two dimensions by an irrational number of turns), and finite point groups. In the following we will mostly focus on finite point groups, which are the most interesting for crystallography.  Finite point groups can be classified.   In one dimension, there are two finite point groups: the trivial group, and the reflection group about the origin, which is isomorphic to .  In two dimensions, there are two infinite families of finite point groups: the cyclic groups of rotations by angle , which are isomorphic to , and the dihedral groups . However, as we will see, if we also impose consistency with the translational symmetries of crystals, only a finite (and very small) number of those survive, which is the essence of the crystallographic restriction theorem.  In three dimensions, there are of course more possibilities. There are 7 infinite families of finite point groups, and 7 additional point groups. For more information on those, see for instance the Wikipedia page on point groups and on point groups in 3D specifically . Again, imposing consistency with translational symmetries leads to the 32 crystallographic point groups.     Molecular point groups  Three-dimensional point groups are sometimes called molecular point groups , because they are important in the study of molecules, see for instance the Wikipedia page on molecular symmetry . For instance, the chemical compound of Xenon tetrafluoride , which consists of four atoms of fluorine placed in a square planar configuration around an atom of xenon, has point group the dihedral group of symmetries of the square.  It turns out that representations and characters are crucial in the study of molecular symmetry. This is because the orbitals of the molecules transform according to irreducible representations of the point group. Thus, to understand the possible states of the system, it is essential to gain information about irreducible representations of the point group, which is encapsulated in its character table. In fact, a lot of the properties of molecules (such as optical activity, spectroscopy, dipole moments, electronic properties, what not - note that I have no idea what these terms really mean :-) ) can be analyzed using irreducible representations of the point group. If you are not convinced, google orbitals irreducible representations , or something like that. You would be surprised how much group and representation theory appears in quantum chemistry! Representations and characters are so important that Wikipedia even has a list of character tables for chemically important 3D point groups ...     Space groups  In the description of crystals, we need more than just point groups. We need space groups , also called crystallographic groups . Roughly speaking, space groups are symmetry groups of particular configurations of objects in space. We do not impose the restriction that a point (the origin) is fixed anymore. So we allow symmetries such as translational symmetries, which are crucial in the study of crystals.  In general, one can think of space groups as combinations of point groups with translational symmetries. More precisely, given a space group, there is an abelian subgroup of translations. Such a subgroup gives rise to the structure of a lattice of points that are invariant under these translations. For particular such lattices, there are sometimes extra symmetries (such as rotations, reflections, etc.), which, together with translations, form the structure of the space group.  Just as for point groups, space groups can be classified.   In one dimension, there are two space groups (also known as line groups ): the group of translations, which is isomorphic to the group of integers , and the infinite dihedral group , which includes reflections.  In two dimensions, there are 17 space groups, also known as wallpaper groups (have a look at this page, it's super fun!). Those are obtained by combining the 5 types of two-dimensional lattices (known as Bravais lattices ) specifying the translational symmetries with the two-dimensional point groups that are consistent with translational symmetries.  In three dimensions, there is a total of 230 different space groups. Those are obtained by combining the 14 types of three-dimensional Bravais lattices with the 32 point groups that are consistent with translational symmetries.     Crystals  We are now ready to discuss symmetry groups of crystals, and the famous crystallographic restriction theorem , which shows how powerful the study of symmetries can be in physics and chemistry.  To start with: what is a crystal? In physics and chemistry, a crystal is a solid material which has a highly ordered microscopic structure: it consists of a lattice of atoms that extends in all directions and is invariant under translations. Examples include snowflakes, diamonds, table salt, etc.  Let us focus on crystals in three dimensions. Mathematically, the lattice of atoms in a crystal is a Bravais lattice : this is an infinite array of discrete points that are generated by a translation: where and are primitive vectors in three dimensions which lie in different directions (not necessarily perpendicular) and span the lattice. Thus a crystal is invariant under translations generated by .  Furthermore, a given crystal may be invariant under symmetry operations that leave a point fixed, such as rotations and reflections. The group of such symmetry operations is a point group; in this context, it is known as a crystallographic point group. Together with translations, it forms the space group of the crystal.  We have seen that finite point groups in three dimensions can be classified: there are 7 infinite families, and 7 additional point groups. But can all of those be point groups of crystals? In other words, can all of these point groups arise as symmetry groups of lattices? The answer to this question is the essence of the crystallographic restriction theorem, and may appear surprising: only a very small, finite, number of point groups are symmetry groups of crystals! For instance, there is no crystal that is invariant under rotations by an angle ! Isn't that surprising?   Crystallographic restriction theorem  Consider a crystal in three dimensions that is invariant under rotations by an angle around an axis. Then the only allowed possibilities are , with the case being the trivial case with no rotational symmetry.  Note that the same result holds for a crystal in two dimensions invariant under rotations.   What? Really? Those are the only possibilities? Imposing translational symmetry is that constraining? Let's prove this! There are a number of different proofs of this theorem. We will first present a geometric proof, and then present a representation theoretic, or matrix based, proof, for fun.   Geometric proof  First, we forget about the case since it is trivial, as it involves no rotational symmetry.  Now suppose that a lattice is invariant under rotations by an angle about an axis. Consider two lattice points and in the plane perpendicular to the axis of rotation, and separated by a translation vector of minimal length (by which I mean that there is no lattice point on the line between and ). Let us rotate point about point by an angle and call the resulting point . Similarly, let us rotate point about by the same angle but in the opposite direction, and call the resulting point .  Let us call the vector joining and . We notice that is parallel to . Thus, if rotation by an angle is a symmetry of the lattice, it follows that the new translation vector must be an integer multiple of , that is, This is because the two points and must be related by a translation generated by , and was chosen to have minimal length.  Now we can relate the length of to the length of and the angle . The four points form a trapezium, with angles and . By basic geometry, we get: Since we must have for some , and hence , we get the constraint: that is, must be a non-negative integer. Since for any angle , the only possible values of are . Solving for for each case, we get, respectively, . Those are the only possible rotational symmetries of a crystal, which concludes the proof.    Representation theoretic proof  Let us now give a representation theoretic, or matrix based, proof. A rotation by an angle about an axis can be seen as a linear operator acting on the two-dimensional vector space perpendicular to the axis of rotation. After choosing a basis for this vector space, such a rotation can be written in terms of a rotation matrix. In the language of group theory, this gives a two-dimensional representation of the cyclic rotation group . On general grounds, we know how to write such a rotation matrix with respect to an orthonormal basis for : This matrix expression for the linear operator is only valid with respect to an orthonormal basis, but its trace (that is, the character of the representation), which is equal to , is invariant under changes of basis, as we know (that is, the characters are the same for equivalent representations related by similarity transformations). So in a different choice of basis, the rotation matrix may look different, but its trace will always be equal to .  Now, in a lattice, it is appropriate to write down how rotations act with respect to the basis given by the primitive translation vectors . Those are in general not orthogonal, nor of length one, so the precise matrix representation may look ugly. However, if a rotation by an angle is a symmetry of the lattice, then we know that it must map each translation vector into an integer linear combination of the other translation vectors. In other words, with respect to this lattice basis, the rotation matrix corresponding to rotation by an angle must have integer entries. In particular, its trace must be an integer. But since we know that the trace is invariant under changes of basis, its trace must also be equal to . Therefore we conclude that for some . The only possibilities are , which correspond to, respectively, , with the last choice corresponding to the identity matrix (i.e. no rotational symmetry). These are the only possible rotational symmetries that are consistent with translational symmetries of a crystal.   This is a highly non-trivial result, and is perhaps unexpected. Why can't we build a lattice that is invariant under five-fold rotations? Or seven-fold rotations? This is related to the fact that we cannot combine objects with a five-fold or seven-fold apparent symmetry in such a way that they completely fill the plane. See for instance this webpage for pretty pictures.  Using the crystallographic restriction theorem, we can enumerate the possible crystallographic point groups in low dimensions.   In two dimensions, we had two infinite families of point groups: the cyclic rotation groups ( ) and the dihedral groups ( ). Since crystals can only be invariant under rotations by an angle with , we see that the only crystallographic point groups are the five cyclic rotation groups and five dihedral groups with , for a total of 10 crystallographic point groups in two dimensions.  In three dimensions, we started with 7 infinite families and 7 additional point groups. Looking at the rotations that are elements of these point groups, one can conclude that there are only 32 crystallographic point groups in three dimensions.   To summarize, the possible symmetries of crystals are highly constrained! This is neat, and is a nice, direct, application of group theory to physics and chemistry. Crystallography is all about group and representation theory!  To end this section, note that the crystallographic restriction theorem is not the end of the story. The story continues with aperiodic tilings and quasicrystals . It is truly fascinating (and has led to a Nobel prize). Have a look at these Wikipedia pages and further resources if you are interested!   "
},
{
  "id": "section-crystallography-2",
  "level": "2",
  "url": "section-crystallography.html#section-crystallography-2",
  "type": "Objectives",
  "number": "3.1",
  "title": "",
  "body": " You should be able to:   Define what point and space groups are.  Prove the crystallographic restriction theorem.   "
},
{
  "id": "section-crystallography-4-2-2",
  "level": "2",
  "url": "section-crystallography.html#section-crystallography-4-2-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "point groups "
},
{
  "id": "section-crystallography-4-3-2",
  "level": "2",
  "url": "section-crystallography.html#section-crystallography-4-3-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "molecular point groups "
},
{
  "id": "section-crystallography-5-2",
  "level": "2",
  "url": "section-crystallography.html#section-crystallography-5-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "space groups crystallographic groups "
},
{
  "id": "section-crystallography-6-2",
  "level": "2",
  "url": "section-crystallography.html#section-crystallography-6-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "crystallographic restriction theorem "
},
{
  "id": "section-crystallography-6-4",
  "level": "2",
  "url": "section-crystallography.html#section-crystallography-6-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Bravais lattice "
},
{
  "id": "section-crystallography-6-7",
  "level": "2",
  "url": "section-crystallography.html#section-crystallography-6-7",
  "type": "Theorem",
  "number": "3.1.1",
  "title": "Crystallographic restriction theorem.",
  "body": " Crystallographic restriction theorem  Consider a crystal in three dimensions that is invariant under rotations by an angle around an axis. Then the only allowed possibilities are , with the case being the trivial case with no rotational symmetry.  Note that the same result holds for a crystal in two dimensions invariant under rotations.  "
},
{
  "id": "section-crystallography-6-9",
  "level": "2",
  "url": "section-crystallography.html#section-crystallography-6-9",
  "type": "Proof",
  "number": "3.1.3.1",
  "title": "Geometric proof.",
  "body": " Geometric proof  First, we forget about the case since it is trivial, as it involves no rotational symmetry.  Now suppose that a lattice is invariant under rotations by an angle about an axis. Consider two lattice points and in the plane perpendicular to the axis of rotation, and separated by a translation vector of minimal length (by which I mean that there is no lattice point on the line between and ). Let us rotate point about point by an angle and call the resulting point . Similarly, let us rotate point about by the same angle but in the opposite direction, and call the resulting point .  Let us call the vector joining and . We notice that is parallel to . Thus, if rotation by an angle is a symmetry of the lattice, it follows that the new translation vector must be an integer multiple of , that is, This is because the two points and must be related by a translation generated by , and was chosen to have minimal length.  Now we can relate the length of to the length of and the angle . The four points form a trapezium, with angles and . By basic geometry, we get: Since we must have for some , and hence , we get the constraint: that is, must be a non-negative integer. Since for any angle , the only possible values of are . Solving for for each case, we get, respectively, . Those are the only possible rotational symmetries of a crystal, which concludes the proof.  "
},
{
  "id": "section-crystallography-6-10",
  "level": "2",
  "url": "section-crystallography.html#section-crystallography-6-10",
  "type": "Proof",
  "number": "3.1.3.2",
  "title": "Representation theoretic proof.",
  "body": " Representation theoretic proof  Let us now give a representation theoretic, or matrix based, proof. A rotation by an angle about an axis can be seen as a linear operator acting on the two-dimensional vector space perpendicular to the axis of rotation. After choosing a basis for this vector space, such a rotation can be written in terms of a rotation matrix. In the language of group theory, this gives a two-dimensional representation of the cyclic rotation group . On general grounds, we know how to write such a rotation matrix with respect to an orthonormal basis for : This matrix expression for the linear operator is only valid with respect to an orthonormal basis, but its trace (that is, the character of the representation), which is equal to , is invariant under changes of basis, as we know (that is, the characters are the same for equivalent representations related by similarity transformations). So in a different choice of basis, the rotation matrix may look different, but its trace will always be equal to .  Now, in a lattice, it is appropriate to write down how rotations act with respect to the basis given by the primitive translation vectors . Those are in general not orthogonal, nor of length one, so the precise matrix representation may look ugly. However, if a rotation by an angle is a symmetry of the lattice, then we know that it must map each translation vector into an integer linear combination of the other translation vectors. In other words, with respect to this lattice basis, the rotation matrix corresponding to rotation by an angle must have integer entries. In particular, its trace must be an integer. But since we know that the trace is invariant under changes of basis, its trace must also be equal to . Therefore we conclude that for some . The only possibilities are , which correspond to, respectively, , with the last choice corresponding to the identity matrix (i.e. no rotational symmetry). These are the only possible rotational symmetries that are consistent with translational symmetries of a crystal.  "
},
{
  "id": "section-quantum-mechanics",
  "level": "1",
  "url": "section-quantum-mechanics.html",
  "type": "Section",
  "number": "3.2",
  "title": "Quantum Mechanics",
  "body": " Quantum Mechanics   You should be able to:   Explain why the states of a quantum mechanical system can be labeled using irreducible representations of the symmetry group, and how the degeneracy of states is computed by looking at the dimensions of the irreducible representations.  Use representation theory to determine the form of the states in the case of a cyclic periodic potential (Bloch's theorem).     In this section we give a very brief introduction to the power of group and representation theory in quantum mechanics.    The Schrödinger equation  The starting point of quantum mechanics is the Schrödinger equation. The state of a physical system in quantum mechanics is determined by a wave-function , which is a solution of a differential equation known as the Schrödinger equation of the system: where is the Hamiltonian , which is a linear differential operator. It can be seen as a quantization of the Hamiltonian of classical mechanics, as we will see later on.   There is something important here that is not often mentioned: quantum mechanics is in many ways easier than classical mechanics. That is because in quantum mechanics, we are solving a linear differential equation to determine the wave-function . So the superposition principle applies; given two solutions and of the Schrödinger equation, any linear combination of those is also a solution. So we can really think of the vector space of solutions (the Hilbert space of states), and think of the Hamiltonian as an operator on that space (if it is finite-dimensional, we can choose a basis and represent it as a matrix).  On the contrary, in classical mechanics, to solve a problem one needs to solve the equations of motion for, say, the position function . Newton's law can be rewritten as These equations of motion for are generally non-linear, except for the case of harmonic motion, i.e. masses connected by springs, in which case is linear in . So in general, the superposition principle does not apply in classical mechanics, and linear combinations of solutions are not solutions of the equations of motion.  This is why group and representation theory are much more useful and powerful in quantum mechanics than in classical mechanics.   To solve the Schrödinger equation we do a separation of variables. We write , where does not depend on time. Substituting back in , we get: which is an eigenvalue problem for the Hamiltonian of the system. here is the energy of the system. This is the key equation that we need to solve.    The symmetry group of the Hamiltonian  The power of group and representation theory is that we will be able to characterize the form of the space of solutions for a given quantum mechanical problem without ever solving the eigenvalue problem. All that we will use are the symmetry properties of the system.  Suppose that is another operator acting on the space of states. We know how an operator transforms: it transforms by a similarity transformation. Thus, the Hamiltonian transforms as We say that the Hamiltonian is invariant under if , that is, or, equivalently, We can look at all such operators that commute with : those form a group , which we call the symmetry group of the Hamiltonian .  More precisely, we could start with the symmetry group , realized in terms of properties of the Hamiltonian (for instance some explicit symmetry of the system, such as periodicity). Then the operators would form a representation of the group , acting on the space of states of the system.    Irreducible representations and degeneracy of states  Now, the key is to realize that two eigenfunctions that are mapped into each other by a symmetry transformation must have the same energy eigenvalue . Indeed, if , then So what this means is that we can group the eigenfunctions of the system into subspaces that are invariant under the action of the symmetry group; all eigenfunctions in each of these subspaces share the same eigenvalue.  This statement follows neatly from representation theory. If is an irreducible representation, then, since , by Schur's lemma we must have for some number . What this means is that all states have the same energy eigenvalue. However, in general is not irreducible. But one can choose a basis for the space of states such that decomposes as a direct sum of irreducible representations , and by Schur's lemma, it follows that with respect to this choice of basis the Hamiltonian also decomposes as a direct sum of diagonal matrices , where is the identity matrix of the size of the corresponding irreducible representation .  To summarize, what this means is that we can choose a basis for the space of states, composed of eigenfunctions of the Hamiltonian, in which the state space decomposes as a direct sum of subspaces that transform according to irreducible representations of the symmetry group. All states in each such subspace are eigenfunctions of the Hamiltonian with the same energy eigenvalue.  This leads to the very important physical concept of degeneracy.   Degeneracy of states  We say that two eigenfunctions of the Hamiltonian are degenerate if they share the same energy eigenvalue.   At first, in the history of physics, when eigenstates that shared the same energy eigenvalues were discovered, it was very puzzling to physicists. Why should states have the same energy eigenvalue? When you diagonalize a generic matrix, you expect distinct eigenvalues.  But from the viewpoint of representation theory, degeneracy is expected, and in fact can be constrained using representation theory. Indeed, we know that the degree of degeneracy of an eigenfunction (that is, the number of degenerate states) is at least as large as the dimension of the irreducible representation that it belongs to. It can be larger if two eigenspaces corresponding to different irreducible representations have the same energy eigenvalue; we call such degeneracy accidental , since it is not determined by symmetry. However, most degeneracies are determined by symmetry.  This provides a beautiful interplay between mathematics and physics. On the one hand, if we know the group of symmetries of a system, we can determine the possible degeneracies, simply by enumerating its irreducible representations and their dimensions. On the other hand, if we observe experimentally that say 8 states are degenerate (as was observed in the 50s when eight baryons were observed with approximately the same mass), then we can use this information to restrict the possible groups of symmetries: assuming that the degeneracy is not accidental, the group of symmetries must be such that it has an 8-dimensional irreducible representation.  The upshot of this discussion could be summarized as follows:   To each energy eigenvalue we can associate a corresponding irreducible representation of the symmetry group of the Hamiltonian. The degeneracy of the eigenvalue is the dimension of the irreducible representation (it could be larger if there is accidental degeneracy).  In the basis for the space of states given by eigenfunctions of the Hamiltonian, the state space decomposes as a direct sum of subspaces that transform according to irreducible representations of the symmetry group. All eigenfunctions in a given subspace share the same energy eigenvalue. Thus, we can label the eigenfunctions of the system using the irreducible representations of the symmetry group, which we call in physics the quantum numbers .     Examples  We will look at two simple examples of the construction. But most relevant examples to quantum mechanics involve continuous groups and their representations, thus for this we will need to wait until later.   Parity  Let us start with a very simple one-dimensional example. The Hamiltonian of a one-dimensional system takes the form for some potential function . Now suppose that . Then the mapping leaves the Hamiltonian invariant. This symmetry group is the order two group .  This means that we can label the eigenfunctions of the system according to irreducible representations of the symmetry group. Here, has only two one-dimensional irreducible representations: the trivial representation (given by ), and the parity representation (given by , ). Those act on states of the system (eigenfunctions). States that transform according to the trivial representation satisfy: that is, they are even. States that transform according to the parity representation transform as: that is, they are odd. The upshot of representation theory is that we can label the states according to whether they are even or odd.  We also know that there is no degeneracy here (barring accidental degeneracy), since all irreducible representations of are one-dimensional.  This example is of course almost trivial: the goal was just to get familiar with how to use the language of representation theory to understand states of a quantum mechanical system.    Bloch's theorem  The second example is more interesting, and in fact is of fundamental importance in solid state physics. We stick with a one-dimensional system, but we consider a potential that is periodic: for some constant . We consider the mapping . This generates a discrete, infinite, abelian group .  Since is abelian, it only has one-dimensional irreducible representations. So as before, there is no degeneracy of states. We can label states using irreducible representations. Those representations are unitary. So for a one-dimensional irreducible representation we get the transformation: for some real number . Since , the representations are indexed by a real number such that So the states of the system can be labeled by such a real number. This is an example of a Brillouin zone .  We can look at the special case of a one-dimensional crystal (note that it can be easily generalized to more than one dimension) with a finite number of sites, say . We can impose a periodic boundary condition, meaning that if we translate from the th site, we go back to the first one. Thus the group of symmetries is generated by the translation , but with the condition . This group is the cyclic group .  The abelian group has one-dimensional irreducible representations . Those are given by representing the generator by the roots of unity , for , where . So we can label the states according to how they transform. For instance, a state that transforms in the th irreducible representation would transform as Now let us write the state as where and is some phase factor. Because of , we must have: Thus we must have and, iterating, . Thus is a linear function of , and hence of . Therefore we can write for some and . Substituting back in , we get: Thus . Substituting back in , and redefining to include in it the arbitrary constant , we get: This is known as a Bloch wave : it is a periodic function multiplied by a plane wave. Representation theory tells us that the quantum mechanical states of a periodic lattice have this form. This is pretty much the statement of Bloch's theorem : that a basis of wave-functions is given by Bloch waves, and that these wave-functions are energy eigenstates of the system.  The amazing thing is that this result follows directly from representation theory, without ever solving the Schrödinger equation! All that we used is the periodic symmetry of the lattice. The particular form of the potential would then be needed to solve for the periodic functions and identify the particular energy eigenvalues corresponding to the eigenstates of the system.    "
},
{
  "id": "section-quantum-mechanics-2",
  "level": "2",
  "url": "section-quantum-mechanics.html#section-quantum-mechanics-2",
  "type": "Objectives",
  "number": "3.2",
  "title": "",
  "body": " You should be able to:   Explain why the states of a quantum mechanical system can be labeled using irreducible representations of the symmetry group, and how the degeneracy of states is computed by looking at the dimensions of the irreducible representations.  Use representation theory to determine the form of the states in the case of a cyclic periodic potential (Bloch's theorem).   "
},
{
  "id": "section-quantum-mechanics-4-2",
  "level": "2",
  "url": "section-quantum-mechanics.html#section-quantum-mechanics-4-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Schrödinger equation Hamiltonian "
},
{
  "id": "section-quantum-mechanics-4-3",
  "level": "2",
  "url": "section-quantum-mechanics.html#section-quantum-mechanics-4-3",
  "type": "Remark",
  "number": "3.2.1",
  "title": "",
  "body": " There is something important here that is not often mentioned: quantum mechanics is in many ways easier than classical mechanics. That is because in quantum mechanics, we are solving a linear differential equation to determine the wave-function . So the superposition principle applies; given two solutions and of the Schrödinger equation, any linear combination of those is also a solution. So we can really think of the vector space of solutions (the Hilbert space of states), and think of the Hamiltonian as an operator on that space (if it is finite-dimensional, we can choose a basis and represent it as a matrix).  On the contrary, in classical mechanics, to solve a problem one needs to solve the equations of motion for, say, the position function . Newton's law can be rewritten as These equations of motion for are generally non-linear, except for the case of harmonic motion, i.e. masses connected by springs, in which case is linear in . So in general, the superposition principle does not apply in classical mechanics, and linear combinations of solutions are not solutions of the equations of motion.  This is why group and representation theory are much more useful and powerful in quantum mechanics than in classical mechanics.  "
},
{
  "id": "section-quantum-mechanics-5-3",
  "level": "2",
  "url": "section-quantum-mechanics.html#section-quantum-mechanics-5-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "invariant symmetry group of the Hamiltonian "
},
{
  "id": "section-quantum-mechanics-6-6",
  "level": "2",
  "url": "section-quantum-mechanics.html#section-quantum-mechanics-6-6",
  "type": "Definition",
  "number": "3.2.2",
  "title": "Degeneracy of states.",
  "body": " Degeneracy of states  We say that two eigenfunctions of the Hamiltonian are degenerate if they share the same energy eigenvalue.  "
},
{
  "id": "section-quantum-mechanics-7-3",
  "level": "2",
  "url": "section-quantum-mechanics.html#section-quantum-mechanics-7-3",
  "type": "Example",
  "number": "3.2.3",
  "title": "Parity.",
  "body": " Parity  Let us start with a very simple one-dimensional example. The Hamiltonian of a one-dimensional system takes the form for some potential function . Now suppose that . Then the mapping leaves the Hamiltonian invariant. This symmetry group is the order two group .  This means that we can label the eigenfunctions of the system according to irreducible representations of the symmetry group. Here, has only two one-dimensional irreducible representations: the trivial representation (given by ), and the parity representation (given by , ). Those act on states of the system (eigenfunctions). States that transform according to the trivial representation satisfy: that is, they are even. States that transform according to the parity representation transform as: that is, they are odd. The upshot of representation theory is that we can label the states according to whether they are even or odd.  We also know that there is no degeneracy here (barring accidental degeneracy), since all irreducible representations of are one-dimensional.  This example is of course almost trivial: the goal was just to get familiar with how to use the language of representation theory to understand states of a quantum mechanical system.  "
},
{
  "id": "section-quantum-mechanics-7-4",
  "level": "2",
  "url": "section-quantum-mechanics.html#section-quantum-mechanics-7-4",
  "type": "Example",
  "number": "3.2.4",
  "title": "Bloch’s theorem.",
  "body": " Bloch's theorem  The second example is more interesting, and in fact is of fundamental importance in solid state physics. We stick with a one-dimensional system, but we consider a potential that is periodic: for some constant . We consider the mapping . This generates a discrete, infinite, abelian group .  Since is abelian, it only has one-dimensional irreducible representations. So as before, there is no degeneracy of states. We can label states using irreducible representations. Those representations are unitary. So for a one-dimensional irreducible representation we get the transformation: for some real number . Since , the representations are indexed by a real number such that So the states of the system can be labeled by such a real number. This is an example of a Brillouin zone .  We can look at the special case of a one-dimensional crystal (note that it can be easily generalized to more than one dimension) with a finite number of sites, say . We can impose a periodic boundary condition, meaning that if we translate from the th site, we go back to the first one. Thus the group of symmetries is generated by the translation , but with the condition . This group is the cyclic group .  The abelian group has one-dimensional irreducible representations . Those are given by representing the generator by the roots of unity , for , where . So we can label the states according to how they transform. For instance, a state that transforms in the th irreducible representation would transform as Now let us write the state as where and is some phase factor. Because of , we must have: Thus we must have and, iterating, . Thus is a linear function of , and hence of . Therefore we can write for some and . Substituting back in , we get: Thus . Substituting back in , and redefining to include in it the arbitrary constant , we get: This is known as a Bloch wave : it is a periodic function multiplied by a plane wave. Representation theory tells us that the quantum mechanical states of a periodic lattice have this form. This is pretty much the statement of Bloch's theorem : that a basis of wave-functions is given by Bloch waves, and that these wave-functions are energy eigenstates of the system.  The amazing thing is that this result follows directly from representation theory, without ever solving the Schrödinger equation! All that we used is the periodic symmetry of the lattice. The particular form of the potential would then be needed to solve for the periodic functions and identify the particular energy eigenvalues corresponding to the eigenstates of the system.  "
},
{
  "id": "section-coupled-harmonic",
  "level": "1",
  "url": "section-coupled-harmonic.html",
  "type": "Section",
  "number": "3.3",
  "title": "Coupled harmonic oscillators",
  "body": " Coupled harmonic oscillators   You should be able to:   Determine the form of the normal modes of a system of masses tied by springs with particular symmetries using representation theory.     In the previous section we argued that quantum mechanics was somewhat easier than classical mechanics, because the Schrödinger equation is linear, and hence representation theory naturally plays a role. But there is one particular context in classical mechanics where the equation of motion is linear: it is the case of a system of coupled harmonic oscillators. As Michael Peskin, a famous physicist, said: Physics is that subset of human experience which can be reduced to coupled harmonic oscillators. The dynamics of systems of coupled harmonic oscillators is crucial in physics, and in fact forms the basis of much of quantum mechanics and quantum field theory.  In classical mechanics, one can think of a system of coupled harmonic oscillators as a system of masses connected by springs. But in fact what we will do in this section applies more generally to study oscillations of any physical system about a stable equilibrium point, as you may have studied in your classical mechanics course.  Going back to the spring-mass system, the system is governed by Hooke's law, which says that the force on the mass by the spring is proportional to its displacement from equilibrium. For instance, if we consider the very simple system of a mass moving in one dimension, and attached by a spring to a fixed wall, then the equation of motion would be where is the mass, is Hooke's constant, and is the displacement of the mass from its equilibrium position. The goal of classical mechanics is to solve the equation of motion to find the displacement as a function of time. In this case, we see that the equation of motion is linear. We know that the general solution will take the form , with .  For a more general system of masses moving in dimensions, each mass can move in independent directions, and hence the displacement of the whole system is given by  -dimensional displacement vectors. All-in-all, this can be packaged in an -dimensional real vector, which we call . The equations of motion will look like (in vector form): for some matrix of coefficients . The key point here is that the equation is still linear. But given a particular spring-mass system, the precise form of the matrix may be messy, and in fact not so easy to write down. The goal of this section will be to extract a lot of information about the motion of the system without ever having to write down explicitly. As you could guess, what we will use is simply the symmetries of the system, and representation theory.    Normal modes  To analyze the behaviour of spring-mass systems in more than one dimension, one needs to understand the concept of normal modes of the system.   Normal modes  We say that a system is in a normal mode if all its parts are oscillating with the same frequency.   Let us go back to . To solve this equation, we will assume that normal modes exist, and see what they look like. We take the ansatz for some positive constant and a vector of coefficients (for the case , we would take the ansatz ). Plugging back in , we obtain the equation which is nothing but an eigenvalue problem for the matrix of coefficients !  In other words, what we have found is that the normal modes are given by eigenvectors of , with oscillating frequency given by the square root of their eigenvalues. Because the equations of motion are linear, we can conclude that the general motion of the system will be given by a linear combination (superposition) of these normal modes.  A few things to note: for the motion to be oscillatory, all eigenvalues of must be non-negative (otherwise we would have an unstable equilibrium point). For a normal mode with positive , all masses are oscillating with the same frequency . For a normal mode with a zero eigenvalue, the corresponding motion is uniform translation of all masses.  The upshot of this discussion is that to understand the motion of the system, we need to find its normal modes, and to find its normal modes, we need to find the eigenvectors of the matrix . This is where representation theory comes into play!    Representation theory to the rescue  Our goal is now to find the eigenvectors and eigenvalues of . As mentioned previously, for large systems of masses, may be a mess. Can we get information about the normal modes without writing explicitly?  The idea is to use symmetries of the system. We consider the group of symmetries that leave the system invariant. Concretely, this means that it leaves invariant. As before, this means that acts on the space of solutions as an -dimensional representation that commutes with . This representation is in general reducible, but one can choose a basis for the space of states such that it decomposes as a direct sum of irreducible representations. By Schur's lemma, then we know that in this basis, the matrix becomes diagonal. Thus the basis vectors are eigenvectors of . Moreover, the space of states also decomposes as a direct sum of subspaces that transform according to the irreducible representations in the decomposition, and any two states in the same subspace share the same eigenvalue.  So given a particular spring-mass system, to understand the different normal modes, or eigenstates of the system, one proceeds as follows:   We find the symmetry group of the system, and how it acts on the space of states as an -dimensional (reducible) representation (in fact we only need its characters).  We use to calculate how it decomposes as a direct sum of irreducible representations.  We know that in this basis, the matrix becomes diagonal, with eigenvalues appearing with degeneracy equal to the dimension of the corresponding irreducible representation. The different eigenvalues give us the possible different normal modes of the system.  We use physical insight or further calculations to determine what these normal modes are.     Examples  In this section we consider two examples. The first one is very simple, and is studied simply to set the stage; the second one is more involved.   Two masses connected by a spring in one dimension  We start with the simple example of two masses connected by a spring and restricted to move in one dimension. We want to understand the normal modes of the system. In this case we can do everything explicitly, so let us start by doing that. But the goal of this example is to show how representation theory can be used to gain information on the system without solving explicitly.  Let and be the displacements of the two masses. The equations of motion are (setting the constants for simplicity): In matrix form, this reads: We could of course solve this equation explicitly here. But let us use representation theory instead. To get the normal modes we want to find eigenvectors for the matrix We want to do so using symmetries of the system.  The symmetry group here is rather simple. It has two elements: the identity, and the exchange of the two masses. Thus . It acts on the two-dimensional space of states in a two-dimensional representation . We can write down the two-dimensional representation explicitly (we will do that below for completeness), but to find its decomposition in terms of irreducible representations we only need its characters. The identity element has character , while the non-trivial element does not leave any mass fixed, hence it must have character . For completeness, the two-dimensional representation is given by the matrices:   Now let us decompose as a direct sum of irreducible representations. Using the character table for , and the decomposition theorem , we can find the decomposition of . If we denote by the trivial representation, and the parity representation (the other irreducible representation of ), then we can write . From , we find the coefficients to be: Thus . In this basis the representation is given by diagonal matrices.  By Schur's lemma, we know that in this basis is also diagonal, i.e. the basis vectors are eigenvectors of , and hence give normal modes of the system. The eigenvalues here are non-degenerate since the irreducible representations are one-dimensional. We do not know from symmetry alone however what the diagonal entries of should be; those correspond to the eigenvalues (the squared frequencies of the normal modes).  But since here we know the specific form of (see ), and see that the trace is 2 and the determinant is 0, the diagonal form of must be So there is one normal mode with zero frequency, and one normal mode with a non-zero frequency. It is easy to identify these normal modes physically. The first mode corresponds to linear translation of the whole system (the spring is not stretched at all). The second mode corresponds to the masses oscillating with the same frequency in opposite directions (the breathing mode ).  Of course this example was rather trivial. We could have solved the equations of motion explicitly. But in more complicated systems, may be difficult to write down, and studying symmetries provides valuable information on the normal modes of the system without having to solve any equation of motion.    The triangular molecule  We now consider the more interesting example of 3 masses in two dimensions connected by three springs in the form of an equilateral triangle. Each mass has two displacement coordinates (horizontal and vertical directions), and hence the displacement vector is -dimensional.  Writing down the matrix for this system would be pretty annoying. So let us not do that. We will use symmetry instead to gain information on the normal modes of the system.  The symmetry group here is the dihedral group which is isomorphic to the symmetric group . It acts on the space of states in the form of a -dimensional representation . We will not write down the representation explicitly, but simply deduce its characters on the three conjugacy classes of . We will use the notation in .  In the conjugacy class containing the identity element, the character of is . In the conjugacy class corresponding to the transpositions, the action is a reflection that leaves one mass fixed and exchanges the other two. Only the fixed mass can contribute to the trace; but of its two displacement coordinates, the one along the axis of reflection is left invariant, while the one perpendicular to it changes sign. Therefore, the character must be . For the class corresponding to the cyclic permutations, no mass is left fixed, and hence .  From this we can get the decomposition of . Using and the character table (with the notation that is the trivial irrep, is the parity one-dimensional irrep, and is the two-dimensional irrep) we get the coefficients: Thus . So in this basis the matrix takes the diagonal form: for some frequencies . Thus there should be four types of normal modes, two of which would have a two-dimensional eigenspace. At least that's what we get from symmetry; there could be additional accidental degeneracies (i.e. some of the could be identical).  In fact one can identify the zero modes physically. Two of them correspond to horizontal and vertical translations of the whole system; those have zero frequency. This corresponds to one of the two-dimensional irreps. There is in fact an accidental degeneracy here; there is another mode with zero frequency, corresponding to cyclic rotation of the whole system. This corresponds to the one-dimensional irrep , since a rotation of the system changes direction under reflections. So there are three zero modes for this system.  We still have one one-dimensional irrep and one two-dimensional irrep. There is one breathing mode , where all masses oscillate inwards and outwards simultaneously. This corresponds to the trivial irrep , since this motion is invariant under all symmetries of the triangle. The two other normal modes are not so easy to guess, but one could calculate the eigenvectors from linear algebra, since they should be orthogonal to the four eigenvectors that we have already determined, and then see how they act on the three masses. See for instance Section III.2 in Zee's book.    "
},
{
  "id": "section-coupled-harmonic-2",
  "level": "2",
  "url": "section-coupled-harmonic.html#section-coupled-harmonic-2",
  "type": "Objectives",
  "number": "3.3",
  "title": "",
  "body": " You should be able to:   Determine the form of the normal modes of a system of masses tied by springs with particular symmetries using representation theory.   "
},
{
  "id": "section-coupled-harmonic-4-3",
  "level": "2",
  "url": "section-coupled-harmonic.html#section-coupled-harmonic-4-3",
  "type": "Definition",
  "number": "3.3.1",
  "title": "Normal modes.",
  "body": " Normal modes  We say that a system is in a normal mode if all its parts are oscillating with the same frequency.  "
},
{
  "id": "section-coupled-harmonic-6-3",
  "level": "2",
  "url": "section-coupled-harmonic.html#section-coupled-harmonic-6-3",
  "type": "Example",
  "number": "3.3.2",
  "title": "Two masses connected by a spring in one dimension.",
  "body": " Two masses connected by a spring in one dimension  We start with the simple example of two masses connected by a spring and restricted to move in one dimension. We want to understand the normal modes of the system. In this case we can do everything explicitly, so let us start by doing that. But the goal of this example is to show how representation theory can be used to gain information on the system without solving explicitly.  Let and be the displacements of the two masses. The equations of motion are (setting the constants for simplicity): In matrix form, this reads: We could of course solve this equation explicitly here. But let us use representation theory instead. To get the normal modes we want to find eigenvectors for the matrix We want to do so using symmetries of the system.  The symmetry group here is rather simple. It has two elements: the identity, and the exchange of the two masses. Thus . It acts on the two-dimensional space of states in a two-dimensional representation . We can write down the two-dimensional representation explicitly (we will do that below for completeness), but to find its decomposition in terms of irreducible representations we only need its characters. The identity element has character , while the non-trivial element does not leave any mass fixed, hence it must have character . For completeness, the two-dimensional representation is given by the matrices:   Now let us decompose as a direct sum of irreducible representations. Using the character table for , and the decomposition theorem , we can find the decomposition of . If we denote by the trivial representation, and the parity representation (the other irreducible representation of ), then we can write . From , we find the coefficients to be: Thus . In this basis the representation is given by diagonal matrices.  By Schur's lemma, we know that in this basis is also diagonal, i.e. the basis vectors are eigenvectors of , and hence give normal modes of the system. The eigenvalues here are non-degenerate since the irreducible representations are one-dimensional. We do not know from symmetry alone however what the diagonal entries of should be; those correspond to the eigenvalues (the squared frequencies of the normal modes).  But since here we know the specific form of (see ), and see that the trace is 2 and the determinant is 0, the diagonal form of must be So there is one normal mode with zero frequency, and one normal mode with a non-zero frequency. It is easy to identify these normal modes physically. The first mode corresponds to linear translation of the whole system (the spring is not stretched at all). The second mode corresponds to the masses oscillating with the same frequency in opposite directions (the breathing mode ).  Of course this example was rather trivial. We could have solved the equations of motion explicitly. But in more complicated systems, may be difficult to write down, and studying symmetries provides valuable information on the normal modes of the system without having to solve any equation of motion.  "
},
{
  "id": "section-coupled-harmonic-6-4",
  "level": "2",
  "url": "section-coupled-harmonic.html#section-coupled-harmonic-6-4",
  "type": "Example",
  "number": "3.3.3",
  "title": "The triangular molecule.",
  "body": " The triangular molecule  We now consider the more interesting example of 3 masses in two dimensions connected by three springs in the form of an equilateral triangle. Each mass has two displacement coordinates (horizontal and vertical directions), and hence the displacement vector is -dimensional.  Writing down the matrix for this system would be pretty annoying. So let us not do that. We will use symmetry instead to gain information on the normal modes of the system.  The symmetry group here is the dihedral group which is isomorphic to the symmetric group . It acts on the space of states in the form of a -dimensional representation . We will not write down the representation explicitly, but simply deduce its characters on the three conjugacy classes of . We will use the notation in .  In the conjugacy class containing the identity element, the character of is . In the conjugacy class corresponding to the transpositions, the action is a reflection that leaves one mass fixed and exchanges the other two. Only the fixed mass can contribute to the trace; but of its two displacement coordinates, the one along the axis of reflection is left invariant, while the one perpendicular to it changes sign. Therefore, the character must be . For the class corresponding to the cyclic permutations, no mass is left fixed, and hence .  From this we can get the decomposition of . Using and the character table (with the notation that is the trivial irrep, is the parity one-dimensional irrep, and is the two-dimensional irrep) we get the coefficients: Thus . So in this basis the matrix takes the diagonal form: for some frequencies . Thus there should be four types of normal modes, two of which would have a two-dimensional eigenspace. At least that's what we get from symmetry; there could be additional accidental degeneracies (i.e. some of the could be identical).  In fact one can identify the zero modes physically. Two of them correspond to horizontal and vertical translations of the whole system; those have zero frequency. This corresponds to one of the two-dimensional irreps. There is in fact an accidental degeneracy here; there is another mode with zero frequency, corresponding to cyclic rotation of the whole system. This corresponds to the one-dimensional irrep , since a rotation of the system changes direction under reflections. So there are three zero modes for this system.  We still have one one-dimensional irrep and one two-dimensional irrep. There is one breathing mode , where all masses oscillate inwards and outwards simultaneously. This corresponds to the trivial irrep , since this motion is invariant under all symmetries of the triangle. The two other normal modes are not so easy to guess, but one could calculate the eigenvectors from linear algebra, since they should be orthogonal to the four eigenvectors that we have already determined, and then see how they act on the three masses. See for instance Section III.2 in Zee's book.  "
},
{
  "id": "section-lagrangian",
  "level": "1",
  "url": "section-lagrangian.html",
  "type": "Section",
  "number": "3.4",
  "title": "The Lagrangian",
  "body": " The Lagrangian   You should be able to:   Use symmetries to specify the form of a Lagrangian, and explain how symmetries are related to conserved quantities.     Symmetries also play a very important role in determining the physical laws of a system. In modern physics, we usually formulate classical and quantum mechanics in terms of either a Lagrangian or a Hamiltonian. In this section we briefly review the Lagrangian formalism, and show how symmetries play an important role.    The Lagrangian and classical mechanics  In the Lagrangian formulation of classical mechanics, one starts with the Lagrangian  of the system, which is defined as , where is the kinetic energy of the system and is its potential energy. We then construct the action of the system from time to :  Hamilton's principle then states that the motion of the system from time to is such that the action has a stationary value (is extremized). This is a very profound statement. Out of all possible paths in configuration space, Nature chooses the path which extremizes the action. The physics is entirely encoded in its Lagrangian; the equations of motion can be obtained by extremizing the action. Isn't that beautiful? All of classical mechanics can be summarized in this neat variational principle.  Using variational calculus, one finds that the action has a stationary value if and only if the Euler-Lagrange equations are satisfied, for , where the are coordinates for the system, and denote the time derivatives of the coordinates.  Thus the physics of a system in classical mechanics is encoded in a single object: its Lagrangian. This makes understanding symmetries of the theory much easier. In terms of the equations of motion, one would say that a system has a symmetry if both sides of the equations of motion transform in the same way, so that the equations are invariant under the symmetry operation. But here the statement is much simpler. A system is symmetric if its action is invariant under the symmetry operation. Or, in the language of representation theory, the action must transform in the trivial representation of the symmetry group. In fact, in most cases, invariance of the action comes from invariance of the Lagrangian itself.  In fact, in modern physics one often starts with the desired symmetries of a given physical system, and uses this to determine the form of the Lagrangian, by writing down the most general action which is invariant under these symmetries. Let me give a very simple example. Consider a free particle in three-dimensional space. Homogeneity of space and time implies that can only depend on : it cannot depend explicitly on or , nor can it depend on the direction of . Then, one can show that must be proportional to by requiring that it is invariant under Galilean transformations of the frame of reference. This constant of proportionality defines the mass of the particle, which can be shown to be positive, since otherwise the action would have no extremum. Thus, simply by requiring invariance under given symmetries, we are able to recover the Lagrangian of the system! The same can be done for a system of particles, see Mechanics by Landau and Lifshitz, Sections 1.3 and 1.4.  This approach is what is done for instance in particle physics. Hamilton's principle (and its quantum version) is postulated. We then study the symmetries of the system, and figure out the most general Lagrangian that is compatible with these symmetries. This Lagrangian will involve a certain number of constants; we then use experiments to fix the value of these constants.    The Lagrangian and quantum physics  Talking about particle physics, I should mention here that quantum mechanics and quantum field theory can also be obtained from the Lagrangian of the system. This beautiful approach is due to Feynman.  While classical mechanics can be summarized by saying that the system takes the path in configuration space which extremizes the action, quantum mechanics can be summarized by saying that the system takes all paths in configuration space, each of which is weighted by the exponential of the action. A simple argument for this goes as follows. Consider the standard double-slit experiment. A particle emitted from a source at time passes through one or the other of two holes, drilled in a screen, and is detected at time by a detector located on the other side of the screen. In quantum mechanics, the amplitude for detection is given by the sum of the amplitudes corresponding to the two paths that the particle can take. But then Feynman asked the following. First, what happens if there are three holes in the screen? Well, then the amplitude is the sum of the three paths. What if there are four holes? Well, it must be the sum of the four paths. And what if I put another screen with some holes in it? Then the amplitude becomes the sum of all possible paths. But then, what if I have an infinity of such screens with an infinity of holes in them, such that the screens are actually no longer there??? The only logical conclusion is that the amplitude then must be the sum of all paths from the source to the detector. It is easy to show (in quantum mechanics) that each path must be weighted by a factor of where is the action of the system. This infinite sum over all paths is what is called in quantum physics a path integral . When , the classical limit is recovered, since the path integral localizes on the classical configuration given by the extremum of . This gives a beautiful conceptual explanation of the difference between quantum and classical physics.  We have just seen that quantum physics can be understood neatly in terms of the action of a system. In fact, all of the fundamental laws of physics can be written in terms of an action principle. This includes electromagnetism, general relativity, the Standard Model of particle physics, and string theory. For instance, almost everything we know about Nature can be captured in the Lagrangian where the first term is the Einstein term, the second the Yang-Mills (or Maxwell) term, and the last the Dirac term. Those describe gravity, the forces of Nature (like electromagnetism and the nuclear forces), and the dynamics of particles like electrons and quarks. You are welcome to try to understand what these terms really mean! :-)    Symmetries and conservation laws  Going back to classical mechanics (although the discussion here has a parallel in quantum physics), from the Lagrangian of a system one can extract the equations of motion. However, for most systems in Nature, these equations are not integrable, which means that they can only be solved numerically (with a big enough computer).  In many cases however a great deal of information can be obtained by studying conserved quantities , which are quantities whose values remain constant during motion. These conserved quantities can often be found relatively easily and then used to reduce the differential system to a simpler one which is easier to solve. In fact, in many cases these conserved quantities are even more interesting than a full solution to the equations of motion. It is therefore of interest to learn how to find conserved quantities.  The key result here is that we can associate conserved quantities to symmetries of the system! This is the fundamental statement of Noether's theorem : For any continuous symmetry of the action of a system, there is a corresponding conserved quantity. And this is not just an abstract statement; we can construct this conserved quantity explicitly. For instance, invariance under time translations gives rise to conservation of energy. Invariance under space translations gives rise to conservation of momentum. Invariance under space rotations gives rise to conservation of angular momentum. Once again, group theory is fundamental!   "
},
{
  "id": "section-lagrangian-2",
  "level": "2",
  "url": "section-lagrangian.html#section-lagrangian-2",
  "type": "Objectives",
  "number": "3.4",
  "title": "",
  "body": " You should be able to:   Use symmetries to specify the form of a Lagrangian, and explain how symmetries are related to conserved quantities.   "
},
{
  "id": "section-lagrangian-4-2",
  "level": "2",
  "url": "section-lagrangian.html#section-lagrangian-4-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Lagrangian action Hamilton's principle "
},
{
  "id": "section-lagrangian-4-3",
  "level": "2",
  "url": "section-lagrangian.html#section-lagrangian-4-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Euler-Lagrange "
},
{
  "id": "section-lagrangian-5-3",
  "level": "2",
  "url": "section-lagrangian.html#section-lagrangian-5-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "path integral "
},
{
  "id": "section-lagrangian-6-3",
  "level": "2",
  "url": "section-lagrangian.html#section-lagrangian-6-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "conserved quantities "
},
{
  "id": "section-lagrangian-6-4",
  "level": "2",
  "url": "section-lagrangian.html#section-lagrangian-6-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Noether's theorem "
},
{
  "id": "section-Lie-groups",
  "level": "1",
  "url": "section-Lie-groups.html",
  "type": "Section",
  "number": "4.1",
  "title": "Lie groups",
  "body": " Lie groups   You should be able to:   Recall the definition of Lie groups and matrix Lie groups.  Relate the interpretation of Lie groups as groups of matrices, groups of continuous transformations of a target space, and in terms of the manifold structure of their parameter spaces.  Identify the fundamental representation of a matrix Lie group.     In the first few sections we discussed at length finite groups and their representations. But in the beginning we also introduced examples of infinite and continuous groups. In this section we go back to the study of continuous groups, and focus on those that also satisfy a differentiability criterion, known as Lie groups. But in fact, all examples of continuous groups that we have seen previously are also examples of Lie groups.    Continuous (topological) groups and Lie groups: abstract definition  Let us go back to discrete groups for a moment. What is a discrete group? It is a discrete set , with a binary operation (that we call group multiplication) satisfying a bunch of axioms. In particular, the binary operation closes, so we can think of it as a mapping , given by , where and on the right-hand side we mean group multiplication of and . We can also define another mapping , which maps elements to their inverses: for . So we encode the structure of a group in terms of the mappings and .  Now, what is a continuous group? The idea is to replace the discrete set by a continuous space of a certain dimension, which we call the dimension of the continuous group. More precisely, to define a continuous group we need to define the notion of continuity. The precise statement is that we add to the set the extra structure of a topology (i.e. a notion of open sets, or proximity ), so that it becomes a topological space. Then, we require that the mappings and be continuous with respect to this topology. This defines the concept of a topological group , which is what we really mean by continuous group .  The idea of Lie groups is to impose the extra structure of differentiability. To define what it means to be differentiable , we introduce an extra structure on the set : we require that be a smooth (i.e. ) manifold. Then, we require that the mappings and be smooth maps.   Lie groups  A Lie group is a real smooth ( ) manifold that is also a group, in which the group operations of multiplication and inversion are smooth maps.   This is a nice, abstract definition, but it requires an understanding of manifolds and differential geometry. Fortunately, as we will see in practice we will not need to know much about differential geometry, as the Lie groups that we will work with will all be realized as groups of matrices that depend continuously on a set of parameters. But let us not get ahead of ourselves: let us first work through a few simple examples.   A one-dimensional Lie group  Consider the set , with binary operation given by multiplication. It is easy to see that it satisfies the axioms of a group. Moreover, is a smooth manifold, and the group operations of multiplication and inversion are given by the mappings and , for , which are smooth maps. Thus is a one-dimensional Lie group.    The circle group  Consider the one-dimensional circle , which can be parameterized by an angle . This is a group under the operation given by addition of angles. Again, is a smooth manifold, and the group operations, given by and are smooth maps. Thus is a one-dimensional Lie group.    The affine group of one dimension  Let us now consider the set of matrices of the form with and . This set forms a group under matrix multiplication. Its underlying manifold is given by , which is a smooth manifold. Using matrix multiplication, we see that and hence the group operation on can be written as: which is smooth. As for inverses, given a matrix its inverse is Thus the group inversion on can be written as: which is also differentiable since . Therefore, this is a two-dimensional Lie group.   Now that we have endowed our groups with the extra structure of a topology, we can define what it means for a group to be compact.   Compact groups  We say that a topological group is compact if its topology is compact.   Of the three examples that we saw above, only the circle group is compact.    Matrix Lie groups  The abstract definition of Lie groups as groups that are also smooth manifolds is nice, but in practice it is a bit too abstract for our purposes. All the Lie groups that we will study in this class have very explicit realizations as matrix groups. To study those, we need to introduce the mother of all Lie groups: the general linear group, which we have already encountered many times.   and  Consider the group of real invertible matrices. Real invertible matrices have real independent entries. One can show that this is a Lie group of dimension . The details of the proof are beyond the scope of this class, but let us briefly sketch the argument. Let be the set of matrices. Then the subset of real invertible matrices is obtained by requiring that the determinant is non-zero. But since the determinant is a polynomial map, one can show that the subset forms an open set in (with respect to the Zariski topology). Using this, one can conclude that is a Lie group of dimension .  Using a similar line of reasoning, one can show that is also a Lie group, with real dimension (since complex invertible matrices have independent complex entries, that is, independent real parameters).   With this example, we can construct many Lie groups, because of the following crucial theorem, known as the closed subgroup theorem :   The closed subgroup theorem  If is a closed subgroup of a Lie group , then is also a Lie group (with the smooth structure agreeing with the embedding). In particular, all closed subgroups of and are Lie groups. Those are known as matrix Lie groups .   We will not prove this theorem here, as it is beyond the scope of this class. But the key is that it implies that all our favourite continuous groups are Lie groups.   and  The group of real matrices with determinant one is a closed subgroup of , and hence a Lie group. Imposing that the determinant is equal to one removes one degree of freedom, and hence the dimension of is .  Similarly, the group of complex-valued matrices with determinant one is a closed subgroup of , and hence a Lie group. Again, imposing that the determinant is equal to one imposes one constraint, but in this case it reduces the number of complex degrees of freedom by one, and hence the number of real degrees of freedom by two. So the real dimension of is .  Note that and are non-compact.    and  The group of real orthogonal matrices is a closed subgroup of , and hence a Lie group. The number of independent real parameters in an orthogonal matrix can be calculated to be , which is the dimension of the Lie group.  The group of special orthogonal matrices (with determinant one) is also a closed subgroup of , and hence a Lie group. In this case, imposing that the determinant of an orthogonal matrix is equal to one is a discrete condition, as any orthogonal matrix must satisfy to start with. Thus it does not reduce the number of degrees of freedom, and hence the dimension of is also .  The orthogonal groups and special orthogonal groups are compact Lie groups.    and  The group of unitary matrices is a closed subgroup of , and hence a Lie group. The number of real independent parameters in an unitary matrix can be calculated to be , which is the dimension of .  The special unitary group is also a closed subgroup of , and hence a Lie group. Imposing the condition that the determinant is equal to one reduces the number of real degrees of freedom by one. Indeed, any unitary matrix has , which means that its determinant can be written as for some real number . Imposing that fixes this real parameter . As a result, the real dimension of is .  Just as for orthogonal groups, both and are compact Lie groups.   In this course we will focus on matrix Lie groups, such as the orthogonal and unitary groups, which are realized as closed subgroups of the general linear groups. This is why we will rarely need to go back to the formal abstract definition of Lie groups.    Lie groups as groups of transformations of a target space  We first introduced Lie groups abstractly, as groups that are also smooth manifolds. We then studied an important class of Lie groups, known as matrix Lie groups, that are realized as closed subgroups of the general linear groups. But concretely, we often think of Lie groups in a third way, as groups of transformations of a target space. For instance, we often think of as the group of rotations in . Let us make these statements a little more precise.  Suppose that we are interested in a group of continuous transformations of some space, which we call the target space  : If the target space has dimension , and we use coordinates on , we can write these transformations as: where the are parameters for the continuous transformations. From this point of view, the abstract continuous group is the parameter space of the transformations, which is parameterized by the . In other words, to each choice of real numbers in a certain set , we assign a corresponding continuous transformation of the target space as above.  From the point of view of transformations, the group operation consists in composition of transformations. How does this relate to the group operation on parameter space? Given two transformations of the target space, corresponding to two points in parameter space, composing the transformations gives a new transformation of the target space, which is assigned to a new point in parameter space. Thus, from the point of view of the parameter space, composing transformations of the target space gives a mapping on parameter space, which specifies the group operation. If is a smooth manifold, we recover the structure of a Lie group.   It is important however to distinguish between the dimension of the target space ( ), and the dimension of the Lie group, which is the number of parameters on which the transformations depend. In other words, the dimension of the Lie group is the dimension of the parameter space , which is the underlying smooth manifold of the Lie group.   All the Lie groups that we have encountered above can be understood as groups of transformations.   Rescalings in one dimension  Let , and consider the group of rescalings parameterized by a non-zero real number . These transformations form an abelian group, with the operation being composition. The parameter space is . Composing two transformations with parameters and , we get: and hence the group operation on parameter space is the mapping given by The underlying parameter space is thus the group with operation given by multiplication, which is a one-dimensional Lie group. It is .    Affine transformations in one dimension  As a variation of the previous example, we consider the group of transformations: with and . These transformations form a non-abelian group. Its parameter space is two-dimensional, and given by . Composing two transformations with parameters and , we get: So the group operation corresponds to the mapping on parameter space given by: This is nothing other than the group operation on the two-dimensional Lie group constructed in .   We also introduced matrix Lie groups above as groups of matrices. But it is also customary to think of them as groups of transformations of a target space.   General linear transformations  Let the target space be an -dimensional real vector space . The linear invertible transformations form the general linear group , which we have already studied. If , then we get the general linear group . Note that, while the dimension of the target space is , the dimension of the Lie group (which is the dimension of the parameter space for real invertible matrices) is .  If we choose the complex vector space for target space, then we get the group . The real dimension of the target space here is , while the dimension of the Lie group is .    When we think of Lie groups as groups of transformations, or as groups of matrices, the underlying manifold structure of the parameter space may not be obvious. We will see that in the following examples.    Orthogonal transformations and rotations in  One can restrict to general linear transformations in that preserve length and angles. Those are given by orthogonal transformations, and form the Lie group , studied in . One can also think of orthogonal transformations as symmetries of a real -dimensional sphere, since they preserve its defining equation Note that while the dimension of the target space is , the dimension of the Lie group is , as orthogonal matrices depend on real independent parameters.  We can also further restrict to special orthogonal transformations, which form the group . These consist of all elements of that are continuously connected to the identity. Geometrically, can be understood as the group of rotations in .  We note that the underlying manifold structure of (that is, of its parameter space) is not obvious to see in general. But for it is clear. Rotations in two dimensions are parameterized in terms of a single angle . Thus the parameter space is the circle , with the group operation given by addition of angles. We recover the one-dimensional Lie group of ! So instead of thinking of as the group of special orthogonal matrices, or as the group of rotations in , we can also think of it as the circle with group operation given by addition of angles. This also makes it clear that it is a compact group, since the circle is compact.  For , things are already more complicated. Rotations in are parameterized by three angles. So its parameter space is three-dimensional, which is indeed the dimension of the Lie group. But if you remember how to parameterize rotations in three dimensions with angles, it is not so straightforward. It turns out that the manifold structure of the parameter space here is , the real projective three-dimensional space. This example already highlights the fact that finding the manifold structure of the underlying parameter space of a matrix Lie group is not in general straightforward.    Unitary transformations in  The unitary group , studied in , can be realized as the group of transformations in that preserve the inner product. One could also think of as the group of symmetries of a complex -dimensional sphere .  As for the orthogonal group, the underlying manifold structure of and is not so obvious to see. But for we can find the parameter space directly. Any special unitary matrix can be parametrized as: for such that . Writing and , the equation becomes which is the equation of a three-sphere in . Thus, the parameter space (or underlying manifold structure) of is the three-sphere , which is a compact manifold.    When we think of Lie groups as groups of transformations, or equivalently as subgroups of , formally what we are doing is constructing a representation of the underlying abstract group. Indeed, to every group element (i.e. point in parameter space), we assign a unique matrix (or a transformation of the target space). So we are building an explicit group homomorphism between the parameter space and . We call this representation the fundamental (or defining ) representation of the matrix Lie group.  For instance, the interpretation of as special orthogonal matrices is the fundamental representation of the abstract Lie group, which is isomorphic to the circle . Similarly, the interpretation of as special unitary matrices is the fundamental representation of the abstract Lie group, which is isomorphic to the three-sphere .     "
},
{
  "id": "section-Lie-groups-2",
  "level": "2",
  "url": "section-Lie-groups.html#section-Lie-groups-2",
  "type": "Objectives",
  "number": "4.1",
  "title": "",
  "body": " You should be able to:   Recall the definition of Lie groups and matrix Lie groups.  Relate the interpretation of Lie groups as groups of matrices, groups of continuous transformations of a target space, and in terms of the manifold structure of their parameter spaces.  Identify the fundamental representation of a matrix Lie group.   "
},
{
  "id": "section-Lie-groups-4-3",
  "level": "2",
  "url": "section-Lie-groups.html#section-Lie-groups-4-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "dimension topological group "
},
{
  "id": "section-Lie-groups-4-5",
  "level": "2",
  "url": "section-Lie-groups.html#section-Lie-groups-4-5",
  "type": "Definition",
  "number": "4.1.1",
  "title": "Lie groups.",
  "body": " Lie groups  A Lie group is a real smooth ( ) manifold that is also a group, in which the group operations of multiplication and inversion are smooth maps.  "
},
{
  "id": "example-Lie-1d",
  "level": "2",
  "url": "section-Lie-groups.html#example-Lie-1d",
  "type": "Example",
  "number": "4.1.2",
  "title": "A one-dimensional Lie group.",
  "body": " A one-dimensional Lie group  Consider the set , with binary operation given by multiplication. It is easy to see that it satisfies the axioms of a group. Moreover, is a smooth manifold, and the group operations of multiplication and inversion are given by the mappings and , for , which are smooth maps. Thus is a one-dimensional Lie group.  "
},
{
  "id": "example-Lie-S1",
  "level": "2",
  "url": "section-Lie-groups.html#example-Lie-S1",
  "type": "Example",
  "number": "4.1.3",
  "title": "The circle group.",
  "body": " The circle group  Consider the one-dimensional circle , which can be parameterized by an angle . This is a group under the operation given by addition of angles. Again, is a smooth manifold, and the group operations, given by and are smooth maps. Thus is a one-dimensional Lie group.  "
},
{
  "id": "example-Lie-affine-1d",
  "level": "2",
  "url": "section-Lie-groups.html#example-Lie-affine-1d",
  "type": "Example",
  "number": "4.1.4",
  "title": "The affine group of one dimension.",
  "body": " The affine group of one dimension  Let us now consider the set of matrices of the form with and . This set forms a group under matrix multiplication. Its underlying manifold is given by , which is a smooth manifold. Using matrix multiplication, we see that and hence the group operation on can be written as: which is smooth. As for inverses, given a matrix its inverse is Thus the group inversion on can be written as: which is also differentiable since . Therefore, this is a two-dimensional Lie group.  "
},
{
  "id": "section-Lie-groups-4-11",
  "level": "2",
  "url": "section-Lie-groups.html#section-Lie-groups-4-11",
  "type": "Definition",
  "number": "4.1.5",
  "title": "Compact groups.",
  "body": " Compact groups  We say that a topological group is compact if its topology is compact.  "
},
{
  "id": "example-Lie-GL",
  "level": "2",
  "url": "section-Lie-groups.html#example-Lie-GL",
  "type": "Example",
  "number": "4.1.6",
  "title": "<span class=\"process-math\">\\(GL(n,\\mathbb{R})\\)<\/span> and <span class=\"process-math\">\\(GL(n,\\mathbb{C})\\)<\/span>.",
  "body": " and  Consider the group of real invertible matrices. Real invertible matrices have real independent entries. One can show that this is a Lie group of dimension . The details of the proof are beyond the scope of this class, but let us briefly sketch the argument. Let be the set of matrices. Then the subset of real invertible matrices is obtained by requiring that the determinant is non-zero. But since the determinant is a polynomial map, one can show that the subset forms an open set in (with respect to the Zariski topology). Using this, one can conclude that is a Lie group of dimension .  Using a similar line of reasoning, one can show that is also a Lie group, with real dimension (since complex invertible matrices have independent complex entries, that is, independent real parameters).  "
},
{
  "id": "theorem-closed-subgroup",
  "level": "2",
  "url": "section-Lie-groups.html#theorem-closed-subgroup",
  "type": "Theorem",
  "number": "4.1.7",
  "title": "The closed subgroup theorem.",
  "body": " The closed subgroup theorem  If is a closed subgroup of a Lie group , then is also a Lie group (with the smooth structure agreeing with the embedding). In particular, all closed subgroups of and are Lie groups. Those are known as matrix Lie groups .  "
},
{
  "id": "example-Lie-sln",
  "level": "2",
  "url": "section-Lie-groups.html#example-Lie-sln",
  "type": "Example",
  "number": "4.1.8",
  "title": "<span class=\"process-math\">\\(SL(n,\\mathbb{R})\\)<\/span> and <span class=\"process-math\">\\(SL(n,\\mathbb{C})\\)<\/span>.",
  "body": " and  The group of real matrices with determinant one is a closed subgroup of , and hence a Lie group. Imposing that the determinant is equal to one removes one degree of freedom, and hence the dimension of is .  Similarly, the group of complex-valued matrices with determinant one is a closed subgroup of , and hence a Lie group. Again, imposing that the determinant is equal to one imposes one constraint, but in this case it reduces the number of complex degrees of freedom by one, and hence the number of real degrees of freedom by two. So the real dimension of is .  Note that and are non-compact.  "
},
{
  "id": "example-Lie-on",
  "level": "2",
  "url": "section-Lie-groups.html#example-Lie-on",
  "type": "Example",
  "number": "4.1.9",
  "title": "<span class=\"process-math\">\\(O(n)\\)<\/span> and <span class=\"process-math\">\\(SO(n)\\)<\/span>.",
  "body": " and  The group of real orthogonal matrices is a closed subgroup of , and hence a Lie group. The number of independent real parameters in an orthogonal matrix can be calculated to be , which is the dimension of the Lie group.  The group of special orthogonal matrices (with determinant one) is also a closed subgroup of , and hence a Lie group. In this case, imposing that the determinant of an orthogonal matrix is equal to one is a discrete condition, as any orthogonal matrix must satisfy to start with. Thus it does not reduce the number of degrees of freedom, and hence the dimension of is also .  The orthogonal groups and special orthogonal groups are compact Lie groups.  "
},
{
  "id": "example-unitary-lie",
  "level": "2",
  "url": "section-Lie-groups.html#example-unitary-lie",
  "type": "Example",
  "number": "4.1.10",
  "title": "<span class=\"process-math\">\\(U(n)\\)<\/span> and <span class=\"process-math\">\\(SU(n)\\)<\/span>.",
  "body": " and  The group of unitary matrices is a closed subgroup of , and hence a Lie group. The number of real independent parameters in an unitary matrix can be calculated to be , which is the dimension of .  The special unitary group is also a closed subgroup of , and hence a Lie group. Imposing the condition that the determinant is equal to one reduces the number of real degrees of freedom by one. Indeed, any unitary matrix has , which means that its determinant can be written as for some real number . Imposing that fixes this real parameter . As a result, the real dimension of is .  Just as for orthogonal groups, both and are compact Lie groups.  "
},
{
  "id": "subsection-Lie-transformations-3",
  "level": "2",
  "url": "section-Lie-groups.html#subsection-Lie-transformations-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "target space parameter space "
},
{
  "id": "subsection-Lie-transformations-5",
  "level": "2",
  "url": "section-Lie-groups.html#subsection-Lie-transformations-5",
  "type": "Remark",
  "number": "4.1.11",
  "title": "",
  "body": " It is important however to distinguish between the dimension of the target space ( ), and the dimension of the Lie group, which is the number of parameters on which the transformations depend. In other words, the dimension of the Lie group is the dimension of the parameter space , which is the underlying smooth manifold of the Lie group.  "
},
{
  "id": "subsection-Lie-transformations-7",
  "level": "2",
  "url": "section-Lie-groups.html#subsection-Lie-transformations-7",
  "type": "Example",
  "number": "4.1.12",
  "title": "Rescalings in one dimension.",
  "body": " Rescalings in one dimension  Let , and consider the group of rescalings parameterized by a non-zero real number . These transformations form an abelian group, with the operation being composition. The parameter space is . Composing two transformations with parameters and , we get: and hence the group operation on parameter space is the mapping given by The underlying parameter space is thus the group with operation given by multiplication, which is a one-dimensional Lie group. It is .  "
},
{
  "id": "subsection-Lie-transformations-8",
  "level": "2",
  "url": "section-Lie-groups.html#subsection-Lie-transformations-8",
  "type": "Example",
  "number": "4.1.13",
  "title": "Affine transformations in one dimension.",
  "body": " Affine transformations in one dimension  As a variation of the previous example, we consider the group of transformations: with and . These transformations form a non-abelian group. Its parameter space is two-dimensional, and given by . Composing two transformations with parameters and , we get: So the group operation corresponds to the mapping on parameter space given by: This is nothing other than the group operation on the two-dimensional Lie group constructed in .  "
},
{
  "id": "subsection-Lie-transformations-10",
  "level": "2",
  "url": "section-Lie-groups.html#subsection-Lie-transformations-10",
  "type": "Example",
  "number": "4.1.14",
  "title": "General linear transformations.",
  "body": " General linear transformations  Let the target space be an -dimensional real vector space . The linear invertible transformations form the general linear group , which we have already studied. If , then we get the general linear group . Note that, while the dimension of the target space is , the dimension of the Lie group (which is the dimension of the parameter space for real invertible matrices) is .  If we choose the complex vector space for target space, then we get the group . The real dimension of the target space here is , while the dimension of the Lie group is .  "
},
{
  "id": "subsection-Lie-transformations-11",
  "level": "2",
  "url": "section-Lie-groups.html#subsection-Lie-transformations-11",
  "type": "Remark",
  "number": "4.1.15",
  "title": "",
  "body": " When we think of Lie groups as groups of transformations, or as groups of matrices, the underlying manifold structure of the parameter space may not be obvious. We will see that in the following examples.  "
},
{
  "id": "subsection-Lie-transformations-12",
  "level": "2",
  "url": "section-Lie-groups.html#subsection-Lie-transformations-12",
  "type": "Example",
  "number": "4.1.16",
  "title": "Orthogonal transformations and rotations in <span class=\"process-math\">\\(\\mathbb{R}^n\\)<\/span>.",
  "body": " Orthogonal transformations and rotations in  One can restrict to general linear transformations in that preserve length and angles. Those are given by orthogonal transformations, and form the Lie group , studied in . One can also think of orthogonal transformations as symmetries of a real -dimensional sphere, since they preserve its defining equation Note that while the dimension of the target space is , the dimension of the Lie group is , as orthogonal matrices depend on real independent parameters.  We can also further restrict to special orthogonal transformations, which form the group . These consist of all elements of that are continuously connected to the identity. Geometrically, can be understood as the group of rotations in .  We note that the underlying manifold structure of (that is, of its parameter space) is not obvious to see in general. But for it is clear. Rotations in two dimensions are parameterized in terms of a single angle . Thus the parameter space is the circle , with the group operation given by addition of angles. We recover the one-dimensional Lie group of ! So instead of thinking of as the group of special orthogonal matrices, or as the group of rotations in , we can also think of it as the circle with group operation given by addition of angles. This also makes it clear that it is a compact group, since the circle is compact.  For , things are already more complicated. Rotations in are parameterized by three angles. So its parameter space is three-dimensional, which is indeed the dimension of the Lie group. But if you remember how to parameterize rotations in three dimensions with angles, it is not so straightforward. It turns out that the manifold structure of the parameter space here is , the real projective three-dimensional space. This example already highlights the fact that finding the manifold structure of the underlying parameter space of a matrix Lie group is not in general straightforward.  "
},
{
  "id": "subsection-Lie-transformations-13",
  "level": "2",
  "url": "section-Lie-groups.html#subsection-Lie-transformations-13",
  "type": "Example",
  "number": "4.1.17",
  "title": "Unitary transformations in <span class=\"process-math\">\\(\\mathbb{C}^n\\)<\/span>.",
  "body": " Unitary transformations in  The unitary group , studied in , can be realized as the group of transformations in that preserve the inner product. One could also think of as the group of symmetries of a complex -dimensional sphere .  As for the orthogonal group, the underlying manifold structure of and is not so obvious to see. But for we can find the parameter space directly. Any special unitary matrix can be parametrized as: for such that . Writing and , the equation becomes which is the equation of a three-sphere in . Thus, the parameter space (or underlying manifold structure) of is the three-sphere , which is a compact manifold.  "
},
{
  "id": "subsection-Lie-transformations-14",
  "level": "2",
  "url": "section-Lie-groups.html#subsection-Lie-transformations-14",
  "type": "Remark",
  "number": "4.1.18",
  "title": "",
  "body": " When we think of Lie groups as groups of transformations, or equivalently as subgroups of , formally what we are doing is constructing a representation of the underlying abstract group. Indeed, to every group element (i.e. point in parameter space), we assign a unique matrix (or a transformation of the target space). So we are building an explicit group homomorphism between the parameter space and . We call this representation the fundamental (or defining ) representation of the matrix Lie group.  For instance, the interpretation of as special orthogonal matrices is the fundamental representation of the abstract Lie group, which is isomorphic to the circle . Similarly, the interpretation of as special unitary matrices is the fundamental representation of the abstract Lie group, which is isomorphic to the three-sphere .  "
},
{
  "id": "section-rotations",
  "level": "1",
  "url": "section-rotations.html",
  "type": "Section",
  "number": "4.2",
  "title": "Rotations in two and three dimensions",
  "body": " Rotations in two and three dimensions   You should be able to:   Calculate the generators of two- and three-dimensional rotations.  Recover finite rotations by exponentiating the generators.     The very cool thing about Lie groups is that almost all of their structure is encoded in their linearization. This is the key insight of Lie. In calculus, you can approximate an analytic function by looking at its linearization (or tangent line) at a point, say . In fact, if the function is analytic, Taylor tells you that you can completely reconstruct the function locally if you know all its derivatives at . But you need to know all derivatives. A similar statement holds in more than one dimension; you can approximate a manifold at a point by looking at its tangent space. But this is only a linearization of the space.  For Lie groups the situation is different. It turns out that you only need to know the linearization of a group near the origin to recover the whole group locally! This is because of the group structure. If you know the first derivative of the group elements (thought of as matrices) at the origin, you can recover the group elements through exponentiation. So we can study the structure of Lie groups by looking at their linearizations at the origin, which are called Lie algebras . In other words, the Lie algebra of a Lie group can be thought of as the linearization, or tangent space, of the group manifold at the origin.  To introduce the concept of Lie algebras, we will first study rotations in two and three dimensions, and then define the formal idea that applies to all Lie groups.    Rotations in two dimensions  Let us start by looking at the Lie group of rotations in two dimensions. Those are given by special orthogonal matrices. We know that we can write any such rotation as a matrix in terms of an angle of rotation . The deep idea of Lie is that we can recover all rotations by doing a rotation by a very small angle many many times. Doesn't sound very deep, but it is. :-) More precisely, we think of infinitesimal rotations. If we take the angle to be small, we can approximate and . Keeping only terms of first order in , we can thus approximate the rotation matrix as Conversely, we can do a similar linear approximation for special orthogonal matrices. If is a special orthogonal matrix which is very close to the identity matrix, we can write for some infinitesimal  . The condition that implies that where we kept only terms of first order in . Thus , that is, is an antisymmetric matrix. But in two dimensions any real antisymmetric matrix is a multiple of , thus we can write for some real parameter as before. So we have recovered the same first order expansion as for rotations. We call the generator of the Lie group (more precisely, it is a matrix representation of the generator of the Lie group).   Starting from orthogonal matrices, we recovered the first order expansion of rotations. But this should only work for special orthogonal matrices. It looks like we never imposed the condition that . Why?   The key insight of Lie is that we can now recover finite rotations from the knowledge of the generator alone. Let be a rotation by a finite angle . Pick a large integer . We can recover by doing  times. In the limit as , becomes an infinitesimal rotation. Thus we get: If we naively use the relation for matrices, we would conclude that In other words, we can recover finite rotations by exponentiating the infinitesimal generator! That is cool. This is due to the group structure, which says that we can recover rotations by successively repeating rotations of smaller angles.  Let us be a little more precise and prove this explicitly, which makes the relation with the group structure more explicit.   The generator of two-dimensional rotations  Let We define the exponential of a matrix through the series: Then any two-dimensional rotation can be written in terms of the generator via exponentiation :     Let us start with a two-dimensional rotation . Since it is a Lie group, we can Taylor expand near the identity: (By derivative of a matrix here we mean derivative of its entries.) Let us now identify the derivatives of the rotation matrix. Rotations form a Lie group. The group structure is given by composition of rotations, which can be written as the requirement that Taking the derivative on both sides with respect to , and then setting , we get We can calculate the left-hand side of via the chain rule: For the right-hand side of , we define the matrix Thus becomes In particular, In fact, taking repeated derivatives of , we get: Evaluating at , we get, by induction on , Thus all derivatives of the rotation matrix at the origin are determined by the generator ! As is clear from the proof, this follows because of the group structure of rotations.  Plugging this back into , with , we get which concludes the proof.   The cool thing here is that all two-dimensional rotations can be recovered by exponentiating the infinitesimal generator . So instead of studying the Lie group directly, we could instead study the properties of the generator . This is our first example of a Lie algebra. We say that is an element of the Lie algebra  : we use the weird font to distinguish the Lie algebra from the Lie group. The algebra is rather trivial however here, since it has only one generator. Our next example will be less trivial.    Rotations in three dimensions  Let us now consider the Lie group consisting of three-dimensional rotations. We think of those as special orthogonal matrices . We do an infinitesimal expansion for an infinitesimal . Then the orthogonality condition becomes Therefore, as for two-dimensional rotations, we conclude that is a real antisymmetric matrix. In fact, it is customary in physics to introduce a factor of in our linearization, and define instead . Then what we have shown is that . Since is a real matrix, then it is equal to its complex conjugate . Thus the condition that can be rewritten as , that is, is a purely imaginary Hermitian matrix.  Any purely imaginary Hermitian matrix can be written as a linear combination of three matrices: Those are the infinitesimal generators of the Lie group . We can write an arbitrary infinitesimal rotation as for three real parameters (we thus see that is a three-dimensional Lie group). Following the same argument as for rotations in two dimensions, we can also conclude that we can write an arbitrary finite rotation in three dimensions (i.e. an element of the Lie group ) by exponentiation: The algebra generated by the generators is the Lie algebra . Now that we have more than one generator, this is more interesting. How do we define the abstract properties of this algebra? (Instead of writing down an explicit representation in terms of three-dimensional matrices.) For this, we need one more element: the notion of a binary operation on the algebra, which, in matrix form, will be given by the commutator. Let us see how this comes about.    Commutation and the commutator  What we have seen so far is that for rotations in two and three dimensions, we can reconstruct the group elements by exponentiating the infinitesimal generators. This is in fact a general statement for all Lie groups, as we will see in the next section. In the context of three-dimensional rotations, we found an explicit representation for the generators in terms of matrices. But just as when we defined abstract groups, we would like to obtain an abstract definition of the algebra of generators of a Lie group. For this, there is one element missing. In general, rotations do not commute. How can we see that from the point of view of the infinitesimal generators?  Let and be infinitesimal rotations. Then where we neglected terms of higher order. If we define the commutator  as then non-commutativity of and is encapsulated in the statement of whether the commutator of their infinitesimal generators vanishes or not.  Thus, to encode the group structure of a Lie group in terms of the abstract notion of the algebra of its infinitesimal generators, we need to specify the commutation relations between the generators. This will give an abstract definition of a Lie algebra, from which a Lie group can be obtained by exponentiation.  For three-dimensional rotations, looking at the representation of the generators in terms of matrices that we found, it is easy to compute that   Check that the generators of three-dimensional rotations satisfy these commutation relations.  This can be encoded neatly using the Levi-Civita symbol , which is defined as: Then: As we can see, the commutator closes, since the right-hand side is a linear combination of the generators. Thus it provides a bilinear operation on the vector space spanned by . This is generally true, as we will see. For any Lie algebra, we are given a bilinear operation, which we write as a commutator, such that We call the the structure constants of the Lie algebra.  Abstractly, we can define the Lie algebra as being the three-dimensional vector space of real linear combinations of the generators , with a bilinear operation specified by .    Differential representation  So far we have worked exclusively with matrix representations of the rotation groups. In fact, we defined the rotation groups in terms of their fundamental, or defining, representations, as subgroups of .  But there are other types of representations that are very useful. Let us focus on three-dimensional rotations as an example. We can represent the infinitesimal generators of rotations as differential operators acting on functions on . To do that, what we need to do is find differential operators that satisfy the commutation relations . It is not too difficult to check that the following differential representation works:   Check that the differential operators satisfy the commutation relations .  You may recognize those operators as the angular momentum operators in quantum mechanics (up to a factor of ). This is not a coincidence! The angular momentum operators in quantum mechanics are a representation of the infinitesimal generators of the group of rotations in three dimensions. In fact, the possibility of going back and forth between differential representations and matrix representations of the Lie algebra is the essence of the duality between the Schrödinger and Heisenberg pictures of quantum mechanics.   "
},
{
  "id": "section-rotations-2",
  "level": "2",
  "url": "section-rotations.html#section-rotations-2",
  "type": "Objectives",
  "number": "4.2",
  "title": "",
  "body": " You should be able to:   Calculate the generators of two- and three-dimensional rotations.  Recover finite rotations by exponentiating the generators.   "
},
{
  "id": "section-rotations-3-2",
  "level": "2",
  "url": "section-rotations.html#section-rotations-3-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Lie algebras "
},
{
  "id": "section-rotations-4-2",
  "level": "2",
  "url": "section-rotations.html#section-rotations-4-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "generator "
},
{
  "id": "section-rotations-4-3",
  "level": "2",
  "url": "section-rotations.html#section-rotations-4-3",
  "type": "Checkpoint",
  "number": "4.2.1",
  "title": "",
  "body": " Starting from orthogonal matrices, we recovered the first order expansion of rotations. But this should only work for special orthogonal matrices. It looks like we never imposed the condition that . Why?  "
},
{
  "id": "section-rotations-4-6",
  "level": "2",
  "url": "section-rotations.html#section-rotations-4-6",
  "type": "Lemma",
  "number": "4.2.2",
  "title": "The generator of two-dimensional rotations.",
  "body": " The generator of two-dimensional rotations  Let We define the exponential of a matrix through the series: Then any two-dimensional rotation can be written in terms of the generator via exponentiation :   "
},
{
  "id": "section-rotations-4-7",
  "level": "2",
  "url": "section-rotations.html#section-rotations-4-7",
  "type": "Proof",
  "number": "4.2.1.1",
  "title": "",
  "body": " Let us start with a two-dimensional rotation . Since it is a Lie group, we can Taylor expand near the identity: (By derivative of a matrix here we mean derivative of its entries.) Let us now identify the derivatives of the rotation matrix. Rotations form a Lie group. The group structure is given by composition of rotations, which can be written as the requirement that Taking the derivative on both sides with respect to , and then setting , we get We can calculate the left-hand side of via the chain rule: For the right-hand side of , we define the matrix Thus becomes In particular, In fact, taking repeated derivatives of , we get: Evaluating at , we get, by induction on , Thus all derivatives of the rotation matrix at the origin are determined by the generator ! As is clear from the proof, this follows because of the group structure of rotations.  Plugging this back into , with , we get which concludes the proof.  "
},
{
  "id": "section-rotations-4-8",
  "level": "2",
  "url": "section-rotations.html#section-rotations-4-8",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Lie algebra "
},
{
  "id": "section-rotations-6-3",
  "level": "2",
  "url": "section-rotations.html#section-rotations-6-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "commutator "
},
{
  "id": "section-rotations-6-6",
  "level": "2",
  "url": "section-rotations.html#section-rotations-6-6",
  "type": "Checkpoint",
  "number": "4.2.3",
  "title": "",
  "body": "Check that the generators of three-dimensional rotations satisfy these commutation relations. "
},
{
  "id": "section-rotations-6-7",
  "level": "2",
  "url": "section-rotations.html#section-rotations-6-7",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "structure constants "
},
{
  "id": "subsection-differential-rep-4",
  "level": "2",
  "url": "section-rotations.html#subsection-differential-rep-4",
  "type": "Checkpoint",
  "number": "4.2.4",
  "title": "",
  "body": "Check that the differential operators satisfy the commutation relations . "
},
{
  "id": "section-lie-algebras",
  "level": "1",
  "url": "section-lie-algebras.html",
  "type": "Section",
  "number": "4.3",
  "title": "Lie algebras",
  "body": " Lie algebras   You should be able to:   Recall the definition of Lie algebras.  Calculate the Lie algebra corresponding to a given Lie group.  Reconstruct the group elements from the Lie algebra generators by exponentiation.     In this section we generalize the discussion about two-dimensional and three-dimensional rotations to more general Lie groups. We will try to come up with an abstract definition for the algebra of generators of a Lie group.  We will proceed in three steps. First, we will study how to extract the Lie algebra corresponding to a given matrix Lie group. Second, we will define the abstract notion of a Lie algebra. Third, we will show how we can recover the group structure corresponding to a Lie algebra through exponentiation.    The Lie algebra of a Lie group  Let us first describe how, given a matrix Lie group, one can extract the corresponding Lie algebra. The discussion here is very similar to what was done for two-dimensional and three-dimensional rotations in .  Geometrically, the Lie algebra is the linearization of the Lie group at the origin. In other words, we replace the group manifold locally near the origin by its tangent space. Since we are working with matrix Lie groups, we can calculate this linearization explicitly by expanding the matrices of the fundamental representation near the identity, and keeping only terms of first order. Let us be a little more precise.  We start with a matrix Lie group. That is, we start with its defining representation, so we can think of the group elements as matrices that depend on real parameters. We want to construct the associated Lie algebra. We proceed in three steps.   We expand the group elements near the identity, to first order: We determine the properties of the matrices by imposing the appropriate condition on . For instance, for , imposing that is a real orthogonal matrix constrains to be a purely imaginary Hermitian matrix.  We find a basis for the -dimensional vector space of matrices satisfying the appropriate constraint. We call the the infinitesimal generators of the Lie group. We write as a linear combination of the :   For any two group elements with first order expansions , , the commutator of matrices encodes whether the group elements commute. Since and are linear combinations of the generators , to know all such commutators we only need to calculate the commutators of the generators . Because of the group structure we know that the commutator closes, that is, the commutator of two generators will be itself a linear combination of the generators. So we can write: for some structure constants . We calculate these structure constants from the form of the generators of the group.   This determines the Lie algebra associated to a Lie group. It is the vector space of real linear combinations of the generators , with a binary operation specified by .   Note that in this approach, it is crucial that we start with a matrix representation of the group. This allows us to do an expansion near the identity matrix, and to determine the bracket by evaluating the commutator of the matrices corresponding to the infinitesimal generators. But in the end, we end up with an algebra that can be defined abstractly in terms of the generators and the relation . It does not depend on the matrix representation anymore. And in fact, had we started with a different matrix representation of the Lie group, we would have obtained a different matrix representation of the generators , but the resulting algebra would have been the same, with the same relation .     Abstract definition of a Lie algebra  In the previous section we have seen how we can determine the linearization of a matrix Lie group at the origin (that is, the associated Lie algebra). We obtained a vector space spanned by the infinitesimal generators of the Lie group, equipped with a bracket operation. We calculated the Lie algebra associated to a Lie group using a specific representation of the group (usually the defining representation). But the end result is an algebraic structure that can be defined entirely abstractly. Let us now define the abstract concept of a Lie algebra.   Lie algebra  A Lie algebra is a vector space over some field (generally taken to be the real numbers in this class), together with a binary operation , called the Lie bracket , that satisfies the following axioms:  Bilinearity: for all and all .  Antisymmetry: for all  The Jacobi identity: for all     This is the abstract definition of a Lie algebra. Concretely, in this course the Lie algebras that we will study will be obtained as linearizations of matrix Lie groups. That is, they will be constructed as in , starting from a matrix representation of a Lie group. Then the vector space is constructed as real linear combinations of the infinitesimal generators of the group, and the Lie bracket is realized explicitly as a commutator of the matrix representation for these generators. We know that the Lie bracket closes, that is, for any two , , as required for a Lie algebra.  In this context, the three axioms in the definition of Lie algebras are clear. The commutator of matrices is certainly bilinear and antisymmetric, by definition. As for the Jacobi identity, one can check that given any three matrices , the commutator satisfies the Jacobi identity .   Check that for any three matrices , the commutator satisfies the Jacobi identity .   Thus the procedure of always produces a Lie algebra. The structure of the algebra is encoded in the structure constants as in .    Recovering a Lie group from a Lie algebra  Now suppose that you are given a Lie algebra . How can you reconstruct the group structure from the Lie algebra?  The procedure is simple: exponentiation. Start with the vector space . We assume that there is a matrix representation for the Lie algebra, so that we can represent elements of the vector space in terms of matrices. Then:  We pick a basis , for . Using the matrix representation we can think of the elements as matrices. A general element of can be written as a linear combination .  We construct a matrix representation for the Lie group by exponentiation: The matrices form a representation of the infinitesimal generators of the Lie group.    The claim is that the matrices thus constructed form a group under matrix multiplication. Associativity is clear. We need to check that the identity matrix is in there; that inverses exist; and that matrix multiplication closes.  Exponentiation maps the origin of the vector space to the matrix which is the identity matrix. So this is good.  As for inverses, for any , is also in , and by exponentiation those are mapped to This follows because for any matrix , we have , which can be checked by expanding the Taylor series for the exponential.  The tricky statement is whether the group multiplication closes. In other words, we need to show that given any two and in , then there exists a such that In other words, for any two , we want to find a such that   To show such a thing, we would like to construct explicitly from and . For to be in , this means that we should be able to write it as a linear combination of and commutators of those.  First, if and commute, then it is straightforward to show that Thus, in this case, the statement is certainly true since , and exponentiation produces an (abelian) group.  Prove that for any two commuting matrices and .  However, is not equal to anymore when and do not commute. If we define by , expand the formal series on both sides of the equality, and determine order by order in and , we obtain the expansion: where stands for an infinite formal series of terms that are expressed as linear combinations of commutators of and . This is essentially the Baker-Campbell-Hausdorff formula . The key point here is that is a formal series of terms in . And if and are close enough to the origin of (this can be stated formally), then the formal series converges to a Lie algebra element . Thus exponentiation constructs a group, at least locally near the identity.  To summarize, from a Lie algebra, one can recover the local behaviour of a Lie group through exponentiation. Nice!   "
},
{
  "id": "section-lie-algebras-2",
  "level": "2",
  "url": "section-lie-algebras.html#section-lie-algebras-2",
  "type": "Objectives",
  "number": "4.3",
  "title": "",
  "body": " You should be able to:   Recall the definition of Lie algebras.  Calculate the Lie algebra corresponding to a given Lie group.  Reconstruct the group elements from the Lie algebra generators by exponentiation.   "
},
{
  "id": "subsection-lie-from-group-7",
  "level": "2",
  "url": "section-lie-algebras.html#subsection-lie-from-group-7",
  "type": "Remark",
  "number": "4.3.1",
  "title": "",
  "body": " Note that in this approach, it is crucial that we start with a matrix representation of the group. This allows us to do an expansion near the identity matrix, and to determine the bracket by evaluating the commutator of the matrices corresponding to the infinitesimal generators. But in the end, we end up with an algebra that can be defined abstractly in terms of the generators and the relation . It does not depend on the matrix representation anymore. And in fact, had we started with a different matrix representation of the Lie group, we would have obtained a different matrix representation of the generators , but the resulting algebra would have been the same, with the same relation .  "
},
{
  "id": "section-lie-algebras-5-3",
  "level": "2",
  "url": "section-lie-algebras.html#section-lie-algebras-5-3",
  "type": "Definition",
  "number": "4.3.2",
  "title": "Lie algebra.",
  "body": " Lie algebra  A Lie algebra is a vector space over some field (generally taken to be the real numbers in this class), together with a binary operation , called the Lie bracket , that satisfies the following axioms:  Bilinearity: for all and all .  Antisymmetry: for all  The Jacobi identity: for all    "
},
{
  "id": "section-lie-algebras-5-6",
  "level": "2",
  "url": "section-lie-algebras.html#section-lie-algebras-5-6",
  "type": "Checkpoint",
  "number": "4.3.3",
  "title": "",
  "body": " Check that for any three matrices , the commutator satisfies the Jacobi identity .  "
},
{
  "id": "section-lie-algebras-6-10",
  "level": "2",
  "url": "section-lie-algebras.html#section-lie-algebras-6-10",
  "type": "Checkpoint",
  "number": "4.3.4",
  "title": "",
  "body": "Prove that for any two commuting matrices and . "
},
{
  "id": "section-su2",
  "level": "1",
  "url": "section-su2.html",
  "type": "Section",
  "number": "4.4",
  "title": "<span class=\"process-math\">\\(SU(2)\\)<\/span>",
  "body": "   You should be able to:   Determine the Lie algebra .  Explain the statement that is a double cover of .     In this course we will mostly focus on the two most important Lie groups in physics, namely and . We have already calculated the Lie algebra associated to the Lie group in . We obtained that is the three-dimensional vector space spanned by elements with the bracket     The Lie algebra  Let us now study the Lie algebra associated to the special unitary group . The fundamental representation of consists of unitary matrices with determinant one: To obtain the Lie algebra, we do a first order expansion To first order, the unitarity condition becomes Therefore which says that is a Hermitian matrix. We also need to impose the condition that . We can write a general complex-valued matrix as for . Then Since we keep only terms of first order in , we can ignore any terms that are order two in the complex numbers . Thus, to first order, we have For this to be equal to one we must have , that is, the matrix is traceless (has vanishing trace).  The conclusion is that must be a traceless Hermitian matrix. Any such matrix can be written as for some real numbers . Indeed, since the matrix is Hermitian, the diagonal terms must be real, and since it is traceless they must add up to zero. The off-diagonal terms must be complex conjugate since the matrix is Hermitian.  It thus follows that the Lie algebra is three-dimensional. A natural basis for the vector space consists of the matrices: Up to the overall factor of , which we include here for convenience, those are known as Pauli matrices . By calculating the commutators, one finds: In other words,   What? This is the same abstract algebra as ! Indeed, it turns out that the Lie algebras and are isomorphic. Really, they are the same. This is absolutely fundamental, and, as we will see, is the reason for the appearance of fermions (particles with half-integer spin) in non-relativistic physics.  This does not mean however that the Lie groups and are isomorphic: in fact they are not. But they are certainly closely related. More precisely, there exists a two-to-one group homomorphism from to . We say that is a double covering of .    vs  We have seen in the previous section that the Lie algebras and are isomorphic. What does this mean for the Lie groups and ?  The fact that their Lie algebras are the same means that the two groups are locally isomorphic , which is a rather striking statement. What this means is that, using exponentiation of the Lie algebra, we would recover the same group structure locally near the identity. This does not mean however that the two groups are globally isomorphic: in fact they are not.  But they are certainly closely related. The precise statement is that there exists a group homomorphism from to that is two-to-one. This is what we show next. We say that is a double covering of .  Let us now construct the group homomorphism .   covers  There exists a two-to-one group homomorphism , which means that the Lie groups and , which share the same Lie algebras , are only locally isomorphic.   We provide a formal proof of this statement using the adjoint representation of the Lie group below. But before we do that, let us write down an informal argument, which may be more enlightening.  Both and share the same Lie algebra. For , we obtained the Lie algebra by constructing the generators of , which is given by the vector space spanned by the Pauli matrices , which we reproduce here for convenience: For , we obtained the algebra by looking at the generators of rotations in three dimensions , which we also reproduce here: One can show that all special unitary matrices in can be obtained by exponentiation, and similarly for special orthogonal matrices in (this is because and are compact and connected). Thus we can write an arbitrary as and an arbitrary as The mapping is then given by .  How do we see that the mapping is two-to-one? Let us argue that it is two-to-one by looking at the special case with , but the argument is general (although a bit more tedious) and can be written explicitly for any choice of parameters.  We know that , since corresponds to a rotation in three dimensions by angle about an axis, hence rotating further by does not do anything. On the other hand, since is diagonal, we can write Thus, So shifting by does not send the unitary matrix to itself; rather it sends it to minus itself. Shifting by would bring back to itself.  As a result, we see that both and are mapped to the same rotation matrix , and hence the mapping is two-to-one. The point here is that rotations have period , while unitary matrices as written in terms of Pauli matrices have period . This is why covers twice.  Let us now write down a formal proof of the theorem.   We will construct the group homomorphism explicitly. In fact, it will be given by the adjoint representation of the group , so let us construct this explicitly.  The adjoint representation of a Lie group is given by a representation of the group elements of as linear operators acting on the Lie algebra of . Since the Lie algebra is an -dimensional vector space, where is the dimension of the Lie group, the adjoint representation maps the group elements to matrices acting on . So it gives a representation of the same dimension as the dimension of the Lie group . In the case of , which has dimension , the adjoint representation is three-dimensional, and represents the elements of as matrices in . As we will show, it turns out that the image of the adjoint representation is , and hence it provides the group homomorphism that we are looking for.  Let us now construct the adjoint representation explicitly. We start with an element , which we think of as a traceless Hermitian matrix. We take an element , which is a special unitary matrix. Then we define: which is basically a similarity transformation of by .  Let us now show that , i.e. is traceless Hermitian. The tracelessness property follows since by the cyclic property of traces. As for being Hermitian, we find: since . Therefore, is Hermitian and traceless. In other words, we have a mapping , which takes . That is, .  We can now define the adjoint representation of . It is given by the group homomorphism , with . In other words, it takes a special unitary matrix , and maps it to the linear operator on . Since is a three-dimensional vector space, this gives a three-dimensional representation of . Note that it is straightforward to show that is a group homomorphism, since by definition of .  The image of is in . We can write any Hermitian traceless matrix as a real linear combination of the Pauli matrices : Thus we can identify , where we map a Hermitian traceless matrix to the vector of coefficients in the basis for given by Pauli matrices. With this identification we can see . But in fact, the image is in , as we now show.  We notice that for any Hermitian matrix , the determinant is calculated as: So we can identify the determinant of , up to a factor of , with the squared length of the vector Since the determinant is preserved by similarity transformations, it follows that This means that the vectors in corresponding to and have the same length. In other words, is a linear operator on that preserves the length of vectors: it is an orthogonal transformation in . Thus . But in fact, we know even more. From , we know that the underlying manifold structure of is . In particular, it is connected (in fact, it is also simply connected). Therefore, the image of the continuous mapping must be connected to the identity in , which means that it must be a subgroup of . Thus   What remains to be shown is that the group homomorphism is surjective, and that it is two-to-one.  We will leave the proof that is surjective as an exercise. (Note that there are many ways that this can be done.)  To show that is two-to-one, pick any unitary matrix , and set . Then since for any Hermitian matrix , Thus the mapping is two-to-one.  Equivalently, we could show that the kernel is non-trivial. The kernel of corresponds to unitary matrices that are mapped to being the identity element of . There are two such matrices, since in both cases , i.e. is the identity in . Thus , where is realized as times the identity matrix. Since the kernel has two elements, this means that is two-to-one.     We have shown that there is a two-to-one group homomorphism . The kernel is , realized as times the identity matrix in . Thus, by the first isomorphism theorem, we can write The groups however are said to be locally isomorphic , since they have isomorphic Lie algebras. Equivalently, this can be seen since if is near the identity, then is not. And hence in a neighbourhood of the identity the map is a local isomorphism.    "
},
{
  "id": "section-su2-2",
  "level": "2",
  "url": "section-su2.html#section-su2-2",
  "type": "Objectives",
  "number": "4.4",
  "title": "",
  "body": " You should be able to:   Determine the Lie algebra .  Explain the statement that is a double cover of .   "
},
{
  "id": "section-su2-4-4",
  "level": "2",
  "url": "section-su2.html#section-su2-4-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Pauli matrices "
},
{
  "id": "section-su2-5-6",
  "level": "2",
  "url": "section-su2.html#section-su2-5-6",
  "type": "Theorem",
  "number": "4.4.1",
  "title": "<span class=\"process-math\">\\(SU(2)\\)<\/span> covers <span class=\"process-math\">\\(SO(3)\\)<\/span>.",
  "body": " covers  There exists a two-to-one group homomorphism , which means that the Lie groups and , which share the same Lie algebras , are only locally isomorphic.  "
},
{
  "id": "section-su2-5-13",
  "level": "2",
  "url": "section-su2.html#section-su2-5-13",
  "type": "Proof",
  "number": "4.4.2.1",
  "title": "",
  "body": " We will construct the group homomorphism explicitly. In fact, it will be given by the adjoint representation of the group , so let us construct this explicitly.  The adjoint representation of a Lie group is given by a representation of the group elements of as linear operators acting on the Lie algebra of . Since the Lie algebra is an -dimensional vector space, where is the dimension of the Lie group, the adjoint representation maps the group elements to matrices acting on . So it gives a representation of the same dimension as the dimension of the Lie group . In the case of , which has dimension , the adjoint representation is three-dimensional, and represents the elements of as matrices in . As we will show, it turns out that the image of the adjoint representation is , and hence it provides the group homomorphism that we are looking for.  Let us now construct the adjoint representation explicitly. We start with an element , which we think of as a traceless Hermitian matrix. We take an element , which is a special unitary matrix. Then we define: which is basically a similarity transformation of by .  Let us now show that , i.e. is traceless Hermitian. The tracelessness property follows since by the cyclic property of traces. As for being Hermitian, we find: since . Therefore, is Hermitian and traceless. In other words, we have a mapping , which takes . That is, .  We can now define the adjoint representation of . It is given by the group homomorphism , with . In other words, it takes a special unitary matrix , and maps it to the linear operator on . Since is a three-dimensional vector space, this gives a three-dimensional representation of . Note that it is straightforward to show that is a group homomorphism, since by definition of .  The image of is in . We can write any Hermitian traceless matrix as a real linear combination of the Pauli matrices : Thus we can identify , where we map a Hermitian traceless matrix to the vector of coefficients in the basis for given by Pauli matrices. With this identification we can see . But in fact, the image is in , as we now show.  We notice that for any Hermitian matrix , the determinant is calculated as: So we can identify the determinant of , up to a factor of , with the squared length of the vector Since the determinant is preserved by similarity transformations, it follows that This means that the vectors in corresponding to and have the same length. In other words, is a linear operator on that preserves the length of vectors: it is an orthogonal transformation in . Thus . But in fact, we know even more. From , we know that the underlying manifold structure of is . In particular, it is connected (in fact, it is also simply connected). Therefore, the image of the continuous mapping must be connected to the identity in , which means that it must be a subgroup of . Thus   What remains to be shown is that the group homomorphism is surjective, and that it is two-to-one.  We will leave the proof that is surjective as an exercise. (Note that there are many ways that this can be done.)  To show that is two-to-one, pick any unitary matrix , and set . Then since for any Hermitian matrix , Thus the mapping is two-to-one.  Equivalently, we could show that the kernel is non-trivial. The kernel of corresponds to unitary matrices that are mapped to being the identity element of . There are two such matrices, since in both cases , i.e. is the identity in . Thus , where is realized as times the identity matrix. Since the kernel has two elements, this means that is two-to-one.   "
},
{
  "id": "section-su2-5-14",
  "level": "2",
  "url": "section-su2.html#section-su2-5-14",
  "type": "Remark",
  "number": "4.4.2",
  "title": "",
  "body": " We have shown that there is a two-to-one group homomorphism . The kernel is , realized as times the identity matrix in . Thus, by the first isomorphism theorem, we can write The groups however are said to be locally isomorphic , since they have isomorphic Lie algebras. Equivalently, this can be seen since if is near the identity, then is not. And hence in a neighbourhood of the identity the map is a local isomorphism.  "
},
{
  "id": "section-general-remarks",
  "level": "1",
  "url": "section-general-remarks.html",
  "type": "Section",
  "number": "4.5",
  "title": "General remarks",
  "body": " General remarks  The presentation of Lie groups and Lie algebras in this course is necessarily unsystematic, and does not do justice to this beautiful area of mathematics. But let us conclude this section with a few general remarks about Lie groups and Lie algebras.   To every Lie group is associated a unique Lie algebra. The Lie algebra is uniquely determined as being the tangent space of the Lie group at the origin, or, in the language of matrix Lie groups, as being the algebra of the infinitesimal generators of the group.    Two Lie groups that have isomorphic Lie algebras are not necessarily isomorphic. Different Lie groups may share the same Lie algebras, such as and . However, Lie groups that have the same Lie algebras are locally isomorphic near the identity. Globally, they are generally related by surjective group homomorphisms, i.e. covering maps. For instance, covers twice, as we have seen. The largest of the groups associated to a Lie algebra is called the universal covering group . It is simply connected (i.e. it consists of one piece and has no holes in it, that is, its fundamental group is trivial). In the case of , its universal covering is , which is simply connected (since it is diffeomorphic to , see ).    While different Lie groups may share the same Lie algebra, there is nonetheless a uniqueness result that is crucial. Lie's third theorem states that every finite-dimensional real Lie algebra is the Lie algebra of some simply connected Lie group. Moreover, if two Lie groups are simply connected and have isomorphic Lie algebras, then the groups themselves are isomorphic. What this means is that to every finite-dimensional real Lie algebra one can associate a unique Lie group that is simply connected.  plays this role for the Lie algebras .   Our goal for the remainder of this class is to study representation theory of Lie groups such as and . More precisely, from physics we are particularly interested in representation theory of , which corresponds to non-relativistic particles.  Representation theory of Lie algebras is generally easier than representation theory of Lie groups, because Lie algebras are linear. We have already seen that given a representation of a Lie algebra, one can reconstruct a representation of a Lie group using exponentiation. So the goal is to study representation theory of Lie groups by studying representation theory of Lie algebras. However, one has to be careful, since different Lie groups may share the same Lie algebra. If we start with a representation of a Lie algebra, and define a representation via exponentiation, how do we know what Lie group we are talking about?  The main result here is that every representation of a simply connected Lie group comes from a representation of its corresponding Lie algebra. So by starting with representations of the Lie algebra, what we are constructing is all representations of the unique simply connected Lie group associated to the algebra (the universal covering). The simply connected property is crucial.  For instance, representation theory of the Lie algebra constructs all representations of the universal covering . However, some of those will not be honest representations of the non-simply connected . As we will see, they are so-called projective , or spin , representations. Those are mappings that preserve group multiplication but only up to a constant. So from the point of view of , representation theory of the Lie algebra constructs not only the honest representations of , but also some spin representations.  Fortunately, in quantum mechanics it is sufficient to preserve the group operation only up to a constant (since wave-functions are only defined up to phase), so we actually do care about spin representations, and should include them. Indeed, as we will see, the odd-dimensional representations (corresponding in physics to particles with integer spin) coming from are honest representations of , while the even-dimensional ones (corresponding in physics to particles with half-integer spin) are spin representations of (they are however true representations of the simply connected ).  Let us now move on to representation theory!  "
},
{
  "id": "section-general-remarks-3",
  "level": "2",
  "url": "section-general-remarks.html#section-general-remarks-3",
  "type": "Remark",
  "number": "4.5.1",
  "title": "",
  "body": " To every Lie group is associated a unique Lie algebra. The Lie algebra is uniquely determined as being the tangent space of the Lie group at the origin, or, in the language of matrix Lie groups, as being the algebra of the infinitesimal generators of the group.  "
},
{
  "id": "section-general-remarks-4",
  "level": "2",
  "url": "section-general-remarks.html#section-general-remarks-4",
  "type": "Remark",
  "number": "4.5.2",
  "title": "",
  "body": " Two Lie groups that have isomorphic Lie algebras are not necessarily isomorphic. Different Lie groups may share the same Lie algebras, such as and . However, Lie groups that have the same Lie algebras are locally isomorphic near the identity. Globally, they are generally related by surjective group homomorphisms, i.e. covering maps. For instance, covers twice, as we have seen. The largest of the groups associated to a Lie algebra is called the universal covering group . It is simply connected (i.e. it consists of one piece and has no holes in it, that is, its fundamental group is trivial). In the case of , its universal covering is , which is simply connected (since it is diffeomorphic to , see ).  "
},
{
  "id": "section-general-remarks-5",
  "level": "2",
  "url": "section-general-remarks.html#section-general-remarks-5",
  "type": "Remark",
  "number": "4.5.3",
  "title": "",
  "body": " While different Lie groups may share the same Lie algebra, there is nonetheless a uniqueness result that is crucial. Lie's third theorem states that every finite-dimensional real Lie algebra is the Lie algebra of some simply connected Lie group. Moreover, if two Lie groups are simply connected and have isomorphic Lie algebras, then the groups themselves are isomorphic. What this means is that to every finite-dimensional real Lie algebra one can associate a unique Lie group that is simply connected.  plays this role for the Lie algebras .  "
},
{
  "id": "section-representation-so3-tensors",
  "level": "1",
  "url": "section-representation-so3-tensors.html",
  "type": "Section",
  "number": "5.1",
  "title": "Tensor representations of <span class=\"process-math\">\\(SO(3)\\)<\/span>",
  "body": " Tensor representations of   You should be able to:   Recognize tensors as objects that transform according to representations of .  Determine the dimension of the irreducible representations associated to symmetric traceless tensors.     In this section we study intuitively what representations of look like. This will give us an intuitive understanding of what the representation theory of should be, which we will then construct explicitly using representations of its Lie algebra in the following sections.    Representations of  Let us start by giving a brief and naive construction of the irreducible representations of .  We start with the cyclic group , which we can think of as a discrete set of rotations in two dimensions by angle . We know its irreducible representations: there are of them, all one-dimensional, given by sending the generator of to for some .  Well, as goes to infinity, we can think of the group as turning into the continuous group of rotations in two dimensions. So we could expect the irreducible representations of to be all one-dimensional (which is true since is abelian), and to be given by the complex numbers for , and with an integer. So there would be an infinite number of them, indexed by .  While this construction is of course very naive (since it is not clear what precisely is meant by the limit here), the intuition is correct. Those are the irreducible representations of , and they are indexed by an integer .    Representations of  Let us now move on to the more interesting case of rotations in three dimensions, that is, . What are the irreducible representations? After looking at , we expect an infinite number of them. But here we do not expect them to be all one-dimensional, since is not abelian.  The simplest representation is of course the trivial one, where we send every element to . This is as usual a rather boring one. It is sometimes called the scalar representation in physics, since, if you think of it as acting on a one-dimensional vector space , then for all , that is, it leaves everything invariant. So a scalar object (which is an object that is invariant under rotations) transforms according to the trivial representation of .  We have already studied another representation of : its defining representation, which associates to every a three-dimensional rotation matrix . In physics, we sometimes call this representation the vector representation . This is because it defines how vectors in transform under rotations. Indeed, if , then under a rotation we get , where is a rotation matrix. In index notation, we would write Turning this around, one could think of vectors as being objects that transform according to the three-dimensional defining representation of .   This is a good time to introduce a notation that is standard in physics, which is to denote the representation of a Lie group by its dimension in bold face. For instance, we would write for the defining representation of . The notation is slightly ambiguous though, because there may be more than one representation of the same dimension. For instance, if a representation is complex, then its complex conjugate has the same dimension (we would then write, say, and for the complex conjugate representations). Nevertheless, this is common notation, and it is usually clear from context what representation is being discussed.   Now you probably see a pattern. How can we get more representations of ? A natural way to think about representations is to think about how they act. Namely, we think of objects that transform in certain ways under rotations. We have already studied how scalars and vectors transform, which gave us the one-dimensional and three-dimensional representations of . What next?  The next objects to look at are matrices. How do matrices transform under rotations? Think of a matrix as being a linear operator on . Then under a rotation (which is a change of basis for ) the matrix will change by a similarity transformation , since is orthogonal. In index notation, this becomes This defines a new representation of . Indeed, we could place the nine components of the matrix in a vector, and then the transformation rule above would give us a nine-dimensional representation of , where we associate to every group element of the matrix with components given by , where is the corresponding rotation matrix. In other words, if you recall the construction of tensor product representations, what we are constructing here is the nine-dimensional representation that is the tensor product of the defining representation with itself: We know that matrices transform according to this representation of   We could keep going and define higher-dimensional representations by looking at how objects with more than two indices transform under rotations. Those objects are known as tensors , and the corresponding representations are known as tensor representations . The rank of a tensor is the number of indices. For instance, a rank tensor transforms as which defines a -dimensional representation of , namely . In fact, we can think of tensors as being objects that transform according to representations of .    Irreducible representations of  In the previous section we constructed an infinite class of representations of by looking at how tensors transform under rotations. But are these representations irreducible? We will not answer this question rigorously here. We will instead look at the rank case to get an intuition about what to expect, and then state the general result without proof.  Let us look at the rank tensor representation (the matrix one) as a starting point. This -dimensional representation maps elements of to operators that act on matrices as This representation will be reducible if there exists a proper subspace of the space of matrices that is invariant under the action of the representation.  The key here is to notice that the transformation preserves the symmetry property of tensors under permutation of indices. In the case of a matrix, we can always write a matrix as a sum of its symmetric and antisymmetric parts: where and . The subspaces given by antisymmetric and symmetric matrices respectively are invariant under the action of the representation. Indeed, we get that A similar argument holds for . Thus the subspaces of symmetric and anti-symmetric rank tensors are invariant subspaces, and thus provide subrepresentations. The number of independent components in a rank anti-symmetric tensor in three dimensions is , while the number of independent components in a rank symmetric tensor in three dimensions is . We thus obtain the decomposition for the nine-dimensional tensor representation.  Now, are the and representations irreducible? It turns out that the three-dimensional one is, and is in fact dual to the vector representation (since in three dimensions rank anti-symmetric tensors are dual to vectors, see Zee's book, section IV.1, for more on this). However the six-dimensional representation is still reducible.  Indeed, consider the subspace consisting of the trace Then one sees that where we used the fact that is an orthogonal matrix, and hence . Therefore the trace is invariant! Thus the subspace spanned by the trace is a one-dimensional invariant subspace, which transforms according to the trivial one-dimensional representation. We thus get the further decomposition . Overall, the nine-dimensional tensor representation decomposes as It turns out that these summands are now all irreducible. The objects that transform according to the five-dimensional representation are the symmetric traceless tensors, which can be written as and are indeed traceless.  A similar decomposition, albeit slightly more complicated, is possible for higher rank tensors. For , it turns out that there is a special duality that can be used to show that for higher rank tensors, only the symmetric traceless tensors give rise to new irreducible representations (see Zee's book, section IV.1). The end result, which we will not prove here, is that all irreducible representations of can be constructed by looking at how symmetric traceless tensors transform .  Our last question for this section is: what is the dimension of these irreducible representations? To find the dimension we need to find the number of independent components of symmetric traceless tensors. This will give the dimensions of the irreducible representations of .   Let be a rank tensor that is fully symmetric under permutations of indices, and such that it is traceless: (Note that it does not matter what pair of indices we choose here, since is fully symmetric.) Then has independent components.    We need to count the number of independent components of . First, let us count the number of components of a symmetric rank tensor. Suppose first that each index can only take values and . Then the possibilities are , , , and so on. This gives possibilities. Then we add a . If we have a single , then we have possibilities for s and s in the remaining indices. If we have two s, then we have possibilities for the remaining indices. And so on. Overall we get: possibilities. So a symmetric rank tensor has independent components.  The tracelessness condition consists of a number of independent conditions. The number of conditions here is the number of values that the indices can take. From the previous paragraph, this is the number of independent components of a rank symmetric tensor, which is . Therefore, the total number of independent components of a symmetric traceless rank tensor is    The end result is that there is an infinite number of irreducible representations for , indexed by a non-negative integer , with dimensions . The objects that transform according to these representations are symmetric traceless rank tensors.   This is the key result of this section. And, if you have done some physics, you may have encountered the formula before. It is rather famous in the history of quantum mechanics and atomic physics. It corresponds to the degeneracy of states of the hydrogen atom (or spherical harmonics). It also corresponds to the multiplicity, or quantum states, of particles with integer spin. This is certainly not a coincidence, as we will see!   "
},
{
  "id": "section-representation-so3-tensors-2",
  "level": "2",
  "url": "section-representation-so3-tensors.html#section-representation-so3-tensors-2",
  "type": "Objectives",
  "number": "5.1",
  "title": "",
  "body": " You should be able to:   Recognize tensors as objects that transform according to representations of .  Determine the dimension of the irreducible representations associated to symmetric traceless tensors.   "
},
{
  "id": "section-representation-so3-tensors-5-3",
  "level": "2",
  "url": "section-representation-so3-tensors.html#section-representation-so3-tensors-5-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "scalar representation "
},
{
  "id": "section-representation-so3-tensors-5-4",
  "level": "2",
  "url": "section-representation-so3-tensors.html#section-representation-so3-tensors-5-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "vector representation "
},
{
  "id": "section-representation-so3-tensors-5-5",
  "level": "2",
  "url": "section-representation-so3-tensors.html#section-representation-so3-tensors-5-5",
  "type": "Remark",
  "number": "5.1.1",
  "title": "",
  "body": " This is a good time to introduce a notation that is standard in physics, which is to denote the representation of a Lie group by its dimension in bold face. For instance, we would write for the defining representation of . The notation is slightly ambiguous though, because there may be more than one representation of the same dimension. For instance, if a representation is complex, then its complex conjugate has the same dimension (we would then write, say, and for the complex conjugate representations). Nevertheless, this is common notation, and it is usually clear from context what representation is being discussed.  "
},
{
  "id": "section-representation-so3-tensors-5-8",
  "level": "2",
  "url": "section-representation-so3-tensors.html#section-representation-so3-tensors-5-8",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "tensors tensor representations "
},
{
  "id": "section-representation-so3-tensors-6-9",
  "level": "2",
  "url": "section-representation-so3-tensors.html#section-representation-so3-tensors-6-9",
  "type": "Lemma",
  "number": "5.1.2",
  "title": "",
  "body": " Let be a rank tensor that is fully symmetric under permutations of indices, and such that it is traceless: (Note that it does not matter what pair of indices we choose here, since is fully symmetric.) Then has independent components.  "
},
{
  "id": "section-representation-so3-tensors-6-10",
  "level": "2",
  "url": "section-representation-so3-tensors.html#section-representation-so3-tensors-6-10",
  "type": "Proof",
  "number": "5.1.3.1",
  "title": "",
  "body": " We need to count the number of independent components of . First, let us count the number of components of a symmetric rank tensor. Suppose first that each index can only take values and . Then the possibilities are , , , and so on. This gives possibilities. Then we add a . If we have a single , then we have possibilities for s and s in the remaining indices. If we have two s, then we have possibilities for the remaining indices. And so on. Overall we get: possibilities. So a symmetric rank tensor has independent components.  The tracelessness condition consists of a number of independent conditions. The number of conditions here is the number of values that the indices can take. From the previous paragraph, this is the number of independent components of a rank symmetric tensor, which is . Therefore, the total number of independent components of a symmetric traceless rank tensor is   "
},
{
  "id": "section-representation-adjoint",
  "level": "1",
  "url": "section-representation-adjoint.html",
  "type": "Section",
  "number": "5.2",
  "title": "Representations of Lie algebras and the adjoint representation",
  "body": " Representations of Lie algebras and the adjoint representation   You should be able to:   Recall the definition of representations of Lie algebras, and distinguish them from representations of Lie groups.  Determine the adjoint representation of a Lie algebra.     The irreducible representations of a Lie algebra are in one-to-one correspondence with the irreducible representations of its associated simply connected Lie group (the universal covering). Concretely, given a representation of a Lie algebra, one may obtain the corresponding representation of the Lie group by exponentiation. Since representations of Lie algebras are easier to construct than for the corresponding Lie groups, we now move on to the construction of irreducible representations of Lie algebras.  In this section we will define more precisely what representations of Lie algebras are, and then look at one important representation that exists for all Lie algebras: the adjoint representation.    Definition  Recall that a Lie algebra is a vector space with a bracket that satisfies a bunch of axioms. Suppose that is -dimensional, and pick a basis for . Then we can write for some choice of structure constants .  A representation of a Lie algebra is simply a mapping that represents the elements of as matrices, with the bracket realized as the commutator of matrices. Concretely, one maps the basis to matrices that satisfy the commutation relations . As usual, if the matrices are , we call the dimension of the representation.  More formally:   Representation of a Lie algebra  Let be a Lie algebra, and let be a vector space. Let be the Lie algebra of all linear endomorphisms (i.e. linear maps ) with bracket given by the commutator of matrices . A representation  of is a mapping that is compatible with the brackets (this is called a Lie algebra homomorphism ): for all . The dimension of the representation is the dimension of .   As for groups, we can talk about irreducible representations , which are representations such that has no proper invariant subspace, that is, no proper subrepresentation.   When we define representations of groups, we map group elements to linear operators in , that is, invertible matrices. Invertibility is required because of the group properties, since we map the group operation to matrix multiplication. For Lie algebras, we map elements of the vector space to linear operators in , i.e. matrices that are not necessarily invertible. This is an important distinction.   We have already seen examples of Lie algebra representations.   Trivial representation  As for groups, the trivial representation always exists for Lie algebras. It is defined by sending all elements of to the zero endomorphism of a one-dimensional vector space , which maps all elements of to the origin. Indeed, if for , where is a basis for , then it certainly preserves the bracket, since for any choice of structure constants.    The defining representation for and  We constructed the Lie algebras by looking at the infinitesimal generators of and in their fundamental, or defining, representations. This gives rise to a corresponding representation of the Lie algebras.  For , we started with the -dimensional representation of consisting of special unitary matrices. We found in that the generators are the Pauli matrices: Those satisfy the commutation relations which defines the three-dimensional Lie algebra . More precisely, the Pauli matrices furnish a two-dimensional representation of the Lie algebra , since they map the generators to matrices that obey the appropriate commutation relations.  In the case of , we started with the -dimensional representation of consisting of special orthogonal matrices. We found in that the infinitesimal generators are: Those also satisfy the commutation relations: Thus defines another representation of the same Lie algebra , this time a three-dimensional one.     The adjoint representation  Before we move on to the study of irreducible representations of the Lie algebra , let us define an important representation that exists for all Lie algebras , which is called the adjoint representation.   The adjoint representation  Let be an -dimensional Lie algebra, and pick a basis , with bracket The structure constants define an -dimensional representation of , called the adjoint representation , as follows. One defines matrices by What this equation means is that the 'th component of the matrix is given by the structure constant . Then these form an -dimensional representation of .    To show that it is a representation, we need to check that the mapping respects the bracket, that is, that the matrices satisfy the commutation relations Well, it turns out that this is a direct consequence of the Jacobi identity. Recall that for a Lie algebra , the bracket satisfies the Jacobi identity for all . In particular, if we pick we get But Thus we can rewrite as Doing the same thing one more time we get: Since the are linearly independent, this means that the coefficients of the linear combination must be identically zero, so we obtain the following condition on the structure constants: We note that , so we can write:   Now if we use the definition of the matrices of the adjoint representation , we can rewrite this equation as This is an equation for the 'th component of a matrix, where the sum over comes from matrix multiplication. Thus it can be rewritten in matrix form as the equation which is precisely the commutation relation of the Lie algebra.   We can define the adjoint representation a little more abstractly, for those who like this stuff. The adjoint representation is a representation that maps elements of the vector space to linear operators on the vector space itself. That is, we think of elements of the Lie algebra as operators acting on the algebra itself. The formal definition is the following:   The adjoint representation (bis)  Let be a Lie algebra, and let be the Lie algebra of linear endomorphisms of . The adjoint representation is defined as the mapping where is the operator on defined by    In this more abstract formulation, we send an element to the operator that acts on by evaluating the bracket of any with the fixed . It may not be obvious at first that this is equivalent to the definition in terms of structure constants, but it is. We will leave the comparison as an exercise.   Show that the abstract definition of the adjoint representation is equivalent to the definition in terms of structure constants, by calculating the components of the matrices corresponding to the linear operators .     The adjoint representation of  Let us now construct the adjoint representation of . We recall the commutation relations The structure constants are thus . We construct the adjoint representation by defining the three matrices , with components given by Recalling the definition of the Levi-Civita symbol, we see that these matrices take the form Those are precisely the generators of , see ! Therefore, the adjoint representation of constructs the infinitesimal generators of , and by exponentiation the defining representation of . Note that this is particular to though; in general, the adjoint representation of a Lie algebra does not construct the defining representation of its associated Lie group. For instance, for , the defining representation is -dimensional (consisting of rotation matrices), while the adjoint representation of the Lie algebra is -dimensional (the dimension of the Lie algebra). These dimensions match only when .    "
},
{
  "id": "section-representation-adjoint-2",
  "level": "2",
  "url": "section-representation-adjoint.html#section-representation-adjoint-2",
  "type": "Objectives",
  "number": "5.2",
  "title": "",
  "body": " You should be able to:   Recall the definition of representations of Lie algebras, and distinguish them from representations of Lie groups.  Determine the adjoint representation of a Lie algebra.   "
},
{
  "id": "section-representation-adjoint-4-5",
  "level": "2",
  "url": "section-representation-adjoint.html#section-representation-adjoint-4-5",
  "type": "Definition",
  "number": "5.2.1",
  "title": "Representation of a Lie algebra.",
  "body": " Representation of a Lie algebra  Let be a Lie algebra, and let be a vector space. Let be the Lie algebra of all linear endomorphisms (i.e. linear maps ) with bracket given by the commutator of matrices . A representation  of is a mapping that is compatible with the brackets (this is called a Lie algebra homomorphism ): for all . The dimension of the representation is the dimension of .  "
},
{
  "id": "section-representation-adjoint-4-6",
  "level": "2",
  "url": "section-representation-adjoint.html#section-representation-adjoint-4-6",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "irreducible representations "
},
{
  "id": "section-representation-adjoint-4-7",
  "level": "2",
  "url": "section-representation-adjoint.html#section-representation-adjoint-4-7",
  "type": "Remark",
  "number": "5.2.2",
  "title": "",
  "body": " When we define representations of groups, we map group elements to linear operators in , that is, invertible matrices. Invertibility is required because of the group properties, since we map the group operation to matrix multiplication. For Lie algebras, we map elements of the vector space to linear operators in , i.e. matrices that are not necessarily invertible. This is an important distinction.  "
},
{
  "id": "section-representation-adjoint-4-9",
  "level": "2",
  "url": "section-representation-adjoint.html#section-representation-adjoint-4-9",
  "type": "Example",
  "number": "5.2.3",
  "title": "Trivial representation.",
  "body": " Trivial representation  As for groups, the trivial representation always exists for Lie algebras. It is defined by sending all elements of to the zero endomorphism of a one-dimensional vector space , which maps all elements of to the origin. Indeed, if for , where is a basis for , then it certainly preserves the bracket, since for any choice of structure constants.  "
},
{
  "id": "example-defining-su2-so3",
  "level": "2",
  "url": "section-representation-adjoint.html#example-defining-su2-so3",
  "type": "Example",
  "number": "5.2.4",
  "title": "The defining representation for <span class=\"process-math\">\\(SU(2)\\)<\/span> and <span class=\"process-math\">\\(SO(3)\\)<\/span>.",
  "body": " The defining representation for and  We constructed the Lie algebras by looking at the infinitesimal generators of and in their fundamental, or defining, representations. This gives rise to a corresponding representation of the Lie algebras.  For , we started with the -dimensional representation of consisting of special unitary matrices. We found in that the generators are the Pauli matrices: Those satisfy the commutation relations which defines the three-dimensional Lie algebra . More precisely, the Pauli matrices furnish a two-dimensional representation of the Lie algebra , since they map the generators to matrices that obey the appropriate commutation relations.  In the case of , we started with the -dimensional representation of consisting of special orthogonal matrices. We found in that the infinitesimal generators are: Those also satisfy the commutation relations: Thus defines another representation of the same Lie algebra , this time a three-dimensional one.  "
},
{
  "id": "section-representation-adjoint-5-3",
  "level": "2",
  "url": "section-representation-adjoint.html#section-representation-adjoint-5-3",
  "type": "Lemma",
  "number": "5.2.5",
  "title": "The adjoint representation.",
  "body": " The adjoint representation  Let be an -dimensional Lie algebra, and pick a basis , with bracket The structure constants define an -dimensional representation of , called the adjoint representation , as follows. One defines matrices by What this equation means is that the 'th component of the matrix is given by the structure constant . Then these form an -dimensional representation of .  "
},
{
  "id": "section-representation-adjoint-5-4",
  "level": "2",
  "url": "section-representation-adjoint.html#section-representation-adjoint-5-4",
  "type": "Proof",
  "number": "5.2.2.1",
  "title": "",
  "body": " To show that it is a representation, we need to check that the mapping respects the bracket, that is, that the matrices satisfy the commutation relations Well, it turns out that this is a direct consequence of the Jacobi identity. Recall that for a Lie algebra , the bracket satisfies the Jacobi identity for all . In particular, if we pick we get But Thus we can rewrite as Doing the same thing one more time we get: Since the are linearly independent, this means that the coefficients of the linear combination must be identically zero, so we obtain the following condition on the structure constants: We note that , so we can write:   Now if we use the definition of the matrices of the adjoint representation , we can rewrite this equation as This is an equation for the 'th component of a matrix, where the sum over comes from matrix multiplication. Thus it can be rewritten in matrix form as the equation which is precisely the commutation relation of the Lie algebra.  "
},
{
  "id": "section-representation-adjoint-5-6",
  "level": "2",
  "url": "section-representation-adjoint.html#section-representation-adjoint-5-6",
  "type": "Definition",
  "number": "5.2.6",
  "title": "The adjoint representation (bis).",
  "body": " The adjoint representation (bis)  Let be a Lie algebra, and let be the Lie algebra of linear endomorphisms of . The adjoint representation is defined as the mapping where is the operator on defined by   "
},
{
  "id": "section-representation-adjoint-5-8",
  "level": "2",
  "url": "section-representation-adjoint.html#section-representation-adjoint-5-8",
  "type": "Checkpoint",
  "number": "5.2.7",
  "title": "",
  "body": " Show that the abstract definition of the adjoint representation is equivalent to the definition in terms of structure constants, by calculating the components of the matrices corresponding to the linear operators .  "
},
{
  "id": "section-representation-adjoint-5-9",
  "level": "2",
  "url": "section-representation-adjoint.html#section-representation-adjoint-5-9",
  "type": "Example",
  "number": "5.2.8",
  "title": "The adjoint representation of <span class=\"process-math\">\\(\\mathfrak{su}(2)\\)<\/span>.",
  "body": " The adjoint representation of  Let us now construct the adjoint representation of . We recall the commutation relations The structure constants are thus . We construct the adjoint representation by defining the three matrices , with components given by Recalling the definition of the Levi-Civita symbol, we see that these matrices take the form Those are precisely the generators of , see ! Therefore, the adjoint representation of constructs the infinitesimal generators of , and by exponentiation the defining representation of . Note that this is particular to though; in general, the adjoint representation of a Lie algebra does not construct the defining representation of its associated Lie group. For instance, for , the defining representation is -dimensional (consisting of rotation matrices), while the adjoint representation of the Lie algebra is -dimensional (the dimension of the Lie algebra). These dimensions match only when .  "
},
{
  "id": "section-highest-weight",
  "level": "1",
  "url": "section-highest-weight.html",
  "type": "Section",
  "number": "5.3",
  "title": "The highest weight construction for <span class=\"process-math\">\\(\\mathfrak{su}(2)\\)<\/span>",
  "body": " The highest weight construction for   You should be able to:   Construct irreducible representations of using the highest weight construction.  Determine the matrices of an irreducible representation in the orthonormal basis of states given by the highest weight construction.  Relate these representations to spherical harmonics.     Let us now do a systematic construction of irreducible representations of the Lie algebra using the highest weight construction. This approach is rather general and can be suitably generalized to construct irreducible representations of Lie algebras in general.  The idea is to construct representations by looking at how they act on vector spaces. In other words, we will construct first the space on which a representation acts, and from there extract the matrices of the representation in an appropriate basis of states.    The highest weight construction  Let be a basis for the three-dimensional Lie algebra , with bracket We want to construct representations of this algebra. To construct a representation, we are looking for three matrices with commutator   Since we are constructing representations up to equivalence, we can always use similarity transformations to make the representation as simple as possible. Our goal is to use a similarity transformation to simultaneously diagonalize as many of the matrices s as possible. But since two matrices that can be diagonalized by the same similarity transformation must commute, we can only diagonalize one of the three s. It is conventional to choose as being diagonal. In other words, we will be constructing representations of such that is a diagonal matrix.  The idea is to construct the vector space on which the representation acts. We will call a state an element of the vector space on which the representation acts and that is an eigenvector of . We use the standard Dirac bra-ket notation. We write the eigenstate of with eigenvalue as : At this stage, all that we know is that is a real number, since representations of are composed of Hermitian matrices (and hence with real eigenvalues).   The Dirac bra-ket notation  The Dirac bra-ket notation is conventional in the treatment of Lie algebras in both physics and mathematics. In this notation, we represent a complex vector as . We represent its complex conjugate transpose as . Thus the norm squared of can be written as In general, for two vectors ,    We are constructing finite-dimensional representations. So we know that only has a finite number of eigenvectors. We pick the state with the largest eigenvalue, and call this state the highest weight state . We will denote it by , with the letter reserved for the largest eigenvalue of in a given representation. We normalize this state so that   We now define a lowering operator  and a raising operator  by It will be convenient, for reasons that will become clear shortly, to use as a basis for our representation, instead of . So we should transform the commutation relations into commutation relations for the new basis. A straightforward calculation shows that So instead of constructing matrices satisfying , we are now trying to construct a diagonal matrix and two matrices satisfying .  are called lowering and raising operators for the following reason. Pick a state , and act with . We get: In other words, is also an eigenstate of , with eigenvalue . So acting with on an eigenstate of produces a new eigenstate with eigenvalue lowered by (hence the name lowering operator), while acting with produces a new eigenstate with eigenvalue raised by (hence the name raising operator).  We will fix the normalization of the eigenstates of using : Then, acting on the highest weight state with , we produce a tower of states: We know that the tower must end at some point, since we are constructing a finite-dimensional representation. Thus there must be an eigenstate of such that   The next step is to figure out what is for a given . This will tell us the dimension of the corresponding representation. To this end, we notice that we have not fully determined how acts on an eigenstate of . All that we know is that for some normalization constant .   Let be eigenstates of such that , with highest weight state (that is, ). Then with     We can compute as follows: Therefore, we get a recursion We can solve this recursion as follows. First, since is the highest weight state, we know that Thus Then By induction, we get for We redefine the index as to get:    With this result we can determine what the lowest weight state is. By definition, it is the end of the tower, so we must have . Then: with Thus we are looking for a solution to the equation There are two solutions: and . The first one does not make sense, since is a highest weight state. Therefore   What this means is that we have constructed the following tower of eigenstates for : There are states. Since these states span the vector space on which our representation acts, must be a positive integer. That is, must be a non-negative half-integer.  The outcome of this construction is the following important result:   Irreducible representations of  There is an infinite tower of irreducible representations for , indexed by a non-negative half-integer , with dimensions . We call the -dimensional representation the spin- representation , and denote its states by (those are eigenstates of with eigenvalues ).   We have not proved here that these representations are irreducible, or that we have obtained all irreducible representations: this is beyond the scope of this class.    Normalization of states  In the construction above we defined the states as: with One can show that these states are orthogonal, that is,    Show that if .   However, the states are not normalized. We normalized the highest weight state by requiring that , but for . Let . We can construct a new basis of states that are orthonormal as    Let be a tower of eigenstates , for that are orthonormal: Then     We can construct a basis of orthonormal states from our previous basis as Clearly, this does not change how acts, since We want to find how and act on this new basis.  Since and are Hermitian, we find and . Thus we can write where for the second equality we applied on the ket . Thus, if we write we get the relation   Now we know that In terms of the normalized basis, this becomes Substituting , we get: As for , we know that In terms of the normalized basis, we get: Substituting :     For clarity, we will now drop the tilde symbol on the normalized states. From now on all states will be assumed to be normalized.     Matrix representations  We have constructed the irreducible representations of using the highest weight construction. We can now write down explicit matrices for these representations, using the orthonormal basis for the vector space on which they act. We will do explicitly the most common representations in physics, the spin and spin representations.   The spin representation  We consider the spin representation, with . There are two states: and . Those are normalized eigenstates of with eigenvalues and .  Using , we get: and   To write down a matrix representation, we think of the states as basis vectors of a two-dimensional vector space. We define Then the action of the operators and can be rewritten in matrix form as We are usually interested in going back to the basis. Since we have Thus Those are none other than the Pauli matrices giving the defining representation of ! See . Thus we have recovered the two-dimensional representation of that is obtained from the infinitesimal generators of .    The spin representation  Consider now the spin representation with , with the three normalized states , and . The action of can be calculated to be: and Using the basis vectors we get the matrices Using , we get: One can check that these matrices indeed satisfy the commutation relations of the Lie algebra. In fact, they are equivalent to the defining representation of as presented in . Indeed, one can find a similarity transformation that brings the matrices of the defining representation of into the matrices above (this is the similarity transformation that diagonalizes ).     Casimir invariant  I will not develop the general theory of Casimir elements here, but let me just say a few words in the context of . Roughly speaking, a Casimir element is a combination of the elements of the Lie algebra that commutes with all elements of the algebra. However, to construct a Casimir element we may take products of matrices in a given representation, and hence we actually leave the algebra (more precisely, a Casimir element lives in the universal enveloping algebra of a Lie algebra).  An important Casimir element is the quadratic Casimir invariant. In the context of , this is the operator Using simple properties of commutators, it is easy to see that and hence commutes with all elements of the Lie algebra .  Since commutes with all elements of the Lie algebra, it follows that can only depend on ; it cannot depend on . (That's because it must be a multiple of the identity matrix, as an operator acting on the vector space spanned by the states .) Thus we can calculate by acting on the highest weight vector: Therefore This Casimir invariant in physics corresponds to the square of the total angular momentum, which you may have seen in your quantum mechanics class. It is the same for all states in a given irreducible representation of .    Differential representation and spherical harmonics  In most of this class we work with matrix representations of Lie groups and Lie algebras. But we have already seen in that we can also represent operators as differential operators acting on the space of functions of some variables. For instance, in we wrote down a representation for the basis vectors of the Lie algebra as differential operators acting on functions , which we reproduce here for convenience: As mentioned there, these operators correspond to the angular momentum operators in quantum mechanics.  Now comes the power of abstract mathematics. We can apply everything that we have found about representation theory of to this particular representation of the Lie algebra. We know that we can decompose the space of functions of in terms of how they transform under the irreducible representations of . It is easier to work in spherical coordinates , since rotations leave invariant, and hence only act on the angular variables . Then we can write a basis for functions on the sphere given by functions that are eigenfunctions of : Moreover, by the construction of the Casimir invariant we know that these functions satisfy: In other words, we decompose the space of functions on the sphere as a direct sum of subspaces that transform according to the irreducible representations of . Here we want true representations of , the group of rotations, so we keep only the representations with a non-negative integer. As a result, any function on the sphere can be written as a linear combination of the functions satisfying the properties above, with and . The functions are known as spherical harmonics , and will certainly show up when you study for instance the hydrogen atom in quantum mechanics. In our context, this is just a different point of view on representation theory of the group of rotations .   "
},
{
  "id": "section-highest-weight-2",
  "level": "2",
  "url": "section-highest-weight.html#section-highest-weight-2",
  "type": "Objectives",
  "number": "5.3",
  "title": "",
  "body": " You should be able to:   Construct irreducible representations of using the highest weight construction.  Determine the matrices of an irreducible representation in the orthonormal basis of states given by the highest weight construction.  Relate these representations to spherical harmonics.   "
},
{
  "id": "section-highest-weight-4-4",
  "level": "2",
  "url": "section-highest-weight.html#section-highest-weight-4-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "state "
},
{
  "id": "section-highest-weight-4-5",
  "level": "2",
  "url": "section-highest-weight.html#section-highest-weight-4-5",
  "type": "Remark",
  "number": "5.3.1",
  "title": "The Dirac bra-ket notation.",
  "body": " The Dirac bra-ket notation  The Dirac bra-ket notation is conventional in the treatment of Lie algebras in both physics and mathematics. In this notation, we represent a complex vector as . We represent its complex conjugate transpose as . Thus the norm squared of can be written as In general, for two vectors ,   "
},
{
  "id": "section-highest-weight-4-6",
  "level": "2",
  "url": "section-highest-weight.html#section-highest-weight-4-6",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "highest weight state "
},
{
  "id": "section-highest-weight-4-7",
  "level": "2",
  "url": "section-highest-weight.html#section-highest-weight-4-7",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "lowering operator raising operator "
},
{
  "id": "section-highest-weight-4-11",
  "level": "2",
  "url": "section-highest-weight.html#section-highest-weight-4-11",
  "type": "Lemma",
  "number": "5.3.2",
  "title": "",
  "body": " Let be eigenstates of such that , with highest weight state (that is, ). Then with   "
},
{
  "id": "section-highest-weight-4-12",
  "level": "2",
  "url": "section-highest-weight.html#section-highest-weight-4-12",
  "type": "Proof",
  "number": "5.3.1.1",
  "title": "",
  "body": " We can compute as follows: Therefore, we get a recursion We can solve this recursion as follows. First, since is the highest weight state, we know that Thus Then By induction, we get for We redefine the index as to get:   "
},
{
  "id": "section-highest-weight-4-16",
  "level": "2",
  "url": "section-highest-weight.html#section-highest-weight-4-16",
  "type": "Theorem",
  "number": "5.3.3",
  "title": "Irreducible representations of <span class=\"process-math\">\\(\\mathfrak{su}(2)\\)<\/span>.",
  "body": " Irreducible representations of  There is an infinite tower of irreducible representations for , indexed by a non-negative half-integer , with dimensions . We call the -dimensional representation the spin- representation , and denote its states by (those are eigenstates of with eigenvalues ).  "
},
{
  "id": "section-highest-weight-5-3",
  "level": "2",
  "url": "section-highest-weight.html#section-highest-weight-5-3",
  "type": "Checkpoint",
  "number": "5.3.4",
  "title": "",
  "body": " Show that if .  "
},
{
  "id": "lemma-raising-lowering",
  "level": "2",
  "url": "section-highest-weight.html#lemma-raising-lowering",
  "type": "Lemma",
  "number": "5.3.5",
  "title": "",
  "body": " Let be a tower of eigenstates , for that are orthonormal: Then   "
},
{
  "id": "section-highest-weight-5-6",
  "level": "2",
  "url": "section-highest-weight.html#section-highest-weight-5-6",
  "type": "Proof",
  "number": "5.3.2.1",
  "title": "",
  "body": " We can construct a basis of orthonormal states from our previous basis as Clearly, this does not change how acts, since We want to find how and act on this new basis.  Since and are Hermitian, we find and . Thus we can write where for the second equality we applied on the ket . Thus, if we write we get the relation   Now we know that In terms of the normalized basis, this becomes Substituting , we get: As for , we know that In terms of the normalized basis, we get: Substituting :   "
},
{
  "id": "section-highest-weight-5-7",
  "level": "2",
  "url": "section-highest-weight.html#section-highest-weight-5-7",
  "type": "Remark",
  "number": "5.3.6",
  "title": "",
  "body": " For clarity, we will now drop the tilde symbol on the normalized states. From now on all states will be assumed to be normalized.  "
},
{
  "id": "section-highest-weight-6-3",
  "level": "2",
  "url": "section-highest-weight.html#section-highest-weight-6-3",
  "type": "Example",
  "number": "5.3.7",
  "title": "The spin <span class=\"process-math\">\\(1\/2\\)<\/span> representation.",
  "body": " The spin representation  We consider the spin representation, with . There are two states: and . Those are normalized eigenstates of with eigenvalues and .  Using , we get: and   To write down a matrix representation, we think of the states as basis vectors of a two-dimensional vector space. We define Then the action of the operators and can be rewritten in matrix form as We are usually interested in going back to the basis. Since we have Thus Those are none other than the Pauli matrices giving the defining representation of ! See . Thus we have recovered the two-dimensional representation of that is obtained from the infinitesimal generators of .  "
},
{
  "id": "section-highest-weight-6-4",
  "level": "2",
  "url": "section-highest-weight.html#section-highest-weight-6-4",
  "type": "Example",
  "number": "5.3.8",
  "title": "The spin <span class=\"process-math\">\\(1\\)<\/span> representation.",
  "body": " The spin representation  Consider now the spin representation with , with the three normalized states , and . The action of can be calculated to be: and Using the basis vectors we get the matrices Using , we get: One can check that these matrices indeed satisfy the commutation relations of the Lie algebra. In fact, they are equivalent to the defining representation of as presented in . Indeed, one can find a similarity transformation that brings the matrices of the defining representation of into the matrices above (this is the similarity transformation that diagonalizes ).  "
},
{
  "id": "section-highest-weight-8-3",
  "level": "2",
  "url": "section-highest-weight.html#section-highest-weight-8-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "spherical harmonics "
},
{
  "id": "section-projective-spin",
  "level": "1",
  "url": "section-projective-spin.html",
  "type": "Section",
  "number": "5.4",
  "title": "Projective and spin representations",
  "body": " Projective and spin representations   You should be able to:   Define projective and spin representations of a group.  Recognize the spin representations of from the representations of its Lie algebra .     Now that we understand the irreducible representations of the Lie algebra , let us now go back to the representations of the Lie group . We know that all irreducible representations of correspond to irreducible representations of the universal cover by exponentiation. But what do they correspond to in terms of the Lie group ?  To answer this question we need to define projective and spin representations, to which we now turn.    Projective representations  One motivation for the definition of projective representations comes from quantum mechanics. In quantum mechanics, the state of a system is specified by a vector in some vector space (or Hilbert space) of possible states. This state is called the wave-function of the system.  But this is not quite precise. The physical probability of finding the system in a state specified by a wave-function is equal to the norm squared . In particular, two wave-functions that only differ by a phase give the same physical probability. So the wave-function is only really defined up to a phase factor: mathematically, the statement is that the state of a system is a vector in a projective vector space (or projective Hilbert space), where two vectors that differ by overall rescaling are identified.  Now suppose that the system has a group of symmetries. As we have already seen, the group of symmetries acts on the space of states of the system. In other words, we get a representation of the group as acting on the space of states. But in fact, since states are only defined up to overall rescaling, we do not really need an honest representation of the group; it is sufficient for the symmetry operations to transform the wave-functions only up to rescaling. This is the idea behind projective representations.   Projective representations  A projective representation of a group is a collection of matrices , , that preserve the group structure up to a constant: for some constants .  More mathematically, a projective representation of a group on a vector space over a field (such as or ) is a group homomorphism from to the projectivization of : where elements of are equivalence classes of invertible linear transformations of that differ by overall rescaling.   This is precisely what we want in quantum mechanics, since overall rescaling of the wave-function by a phase factor does not change the physics. In other words, given a group of symmetries for a quantum mechanical system, we know that it acts on the space of states of the system as a projective representation. So our goal to understand the system is to classify projective representations of the group of symmetries.  But how do we construct projective representations of a group ? We have already seen that the irreducible representations of a Lie algebra are in one-to-one correspondence with the irreducible ordinary representations of the associated simply-connected Lie group. As for projective representations, the key result is Bargmann's theorem , which tells us that for a large class of groups (which includes , the Lorentz group and the Poincaré group), every projective unitary representation of comes from an ordinary representation of the universal cover . Great! In fact, for finite-dimensional representations this is always true regardless of the group. But in quantum mechanics the Hilbert space is often infinite-dimensional, so one has to be careful, but Bargmann's theorem holds for the groups of interest such as rotations, translations and Lorentz transformations.  In the context of , we know that its universal cover is . So what this means is that all irreducible projective representations of come from ordinary irreducible representations of , which in turn correspond to irreducible representations of the Lie algebra , which we have already constructed. So we already know all projective representations of !  Before we look at those representations more closely, let us define a particular type of projective representations that is very important in physics.    Spin representations  There is a particular type of projective representations that is fundamental in physics. Those are called spin representations . They are defined for the special orthogonal groups (and more generally for - the discussion below can be easily adapted to this more general setup).  Roughly speaking, spin representations are representations of the elements of (which you can think of as rotations) that pick up a sign when you rotate by an angle of about an axis. Those are particular types of projective representations, since they preserve the group law only up to a sign. We call spinors the objects that transform according to spin representations of , which should be contrasted with tensors , which are objects that transform according to ordinary representations of .  The more precise definition of spin representations is in terms of the double cover of . We have already seen that has a double cover, which is given by the group . It turns out that in general, the group has a unique connected double cover. We call this double cover the spin group , and denote it by . Then there is a group homomorphism whose kernel is . Spin representations of are defined as being the ordinary representations of the spin group that do not come from ordinary representations of .  In the case of , its unique connected double cover is , and hence . Therefore, we know that all ordinary representations of that do not come from ordinary representations of are spin representations.    Spin representations for  With this under our belt, we can now go back to representation theory of . In the previous section we constructed all irreducible representations of the Lie algebra using the highest weight construction. We obtained an infinite tower of irreducible representations, indexed by a non-negative half-integer , with dimensions .  We know that these representations are in one-to-one correspondence with the irreducible representations of the simply connected Lie group . But in physics we are often interested in the group of rotations , not . What do the representations of the Lie algebra correspond to in terms of the non-simply connected Lie group ?  From the previous discussion and Bargmann's theorem, we know that exponentiating the representations of will generally give projective representations of . Moreover, since is the unique connected double cover of , we know that they will all be either ordinary or spin representations of . How do we distinguish between the two?  Let us first work out an example. Consider the spin- representation of , with . The representation is given by the Pauli matrices , reproduced here for convenience: Now consider two elements of the Lie algebra given by and for some . By exponentiation, these give rise to matrices Since exponentiating a diagonal matrix means exponentiating the diagonal components, we get: Now suppose that . Then we get: where is the identity matrix. But in , rotating about an axis by should be the identity transformation, not minus the identity transformation! Thus we conclude that this representation does not quite preserve the group structure: it preserves it only up to sign. That is, it is a spin representation of !  This was somewhat expected, because when we constructed representations of in terms of how tensors transform, we only obtained -dimensional representations with a non-negative integer: we never saw the representations with a half-integer.  But what about the other representations of with half-integer ? Are they ordinary or spin representations?  Consider the highest weight construction in the previous section. In this construction, was always a diagonal matrix, whose diagonal entries corresponded to the values of between and . If is a half-integer, then those diagonal entries are all half-integers. Then if we construct matrices by exponentiating the matrices , the same argument above will go through, and we will always end up with the statement that a rotation by gives minus the identity matrix. (Note that this does not happen if the diagonal values of are integers, which is the case when is an integer.)  Therefore we obtain the very important result that finite-dimensional irreducible projective representations of come in two classes:  An infinite class of ordinary representations, indexed by a non-negative integer , with dimensions . Those are tensor representations , and we call objects that transform according to these representations tensors (for , we call them scalars , and for , we call them vectors ).  An infinite class of spin representations, indexed by a positive half-integer (which is not an integer), with dimensions . Those are spin representations , and we call objects that transform according to these representations spinors .    Isn't that cool? Now you see how spinors come about in physics. As you may already know, in physics we call particles that transform according to ordinary representations bosons (they have integer spin), and particles that transform according to spin representations fermions (they have half-integer spins). Those have very different physical properties, due to the difference between Bose-Einstein and Fermi-Dirac statistics (the Pauli exclusion principle). For instance, particles that mediate forces, such as photons, gluons, the W and Z bosons, and the Higgs, are bosons. On the other hand, particles that make up matter, such as electrons, protons, muons, quarks, etc., are fermions. Cool, hey?   "
},
{
  "id": "section-projective-spin-2",
  "level": "2",
  "url": "section-projective-spin.html#section-projective-spin-2",
  "type": "Objectives",
  "number": "5.4",
  "title": "",
  "body": " You should be able to:   Define projective and spin representations of a group.  Recognize the spin representations of from the representations of its Lie algebra .   "
},
{
  "id": "section-projective-spin-4-5",
  "level": "2",
  "url": "section-projective-spin.html#section-projective-spin-4-5",
  "type": "Definition",
  "number": "5.4.1",
  "title": "Projective representations.",
  "body": " Projective representations  A projective representation of a group is a collection of matrices , , that preserve the group structure up to a constant: for some constants .  More mathematically, a projective representation of a group on a vector space over a field (such as or ) is a group homomorphism from to the projectivization of : where elements of are equivalence classes of invertible linear transformations of that differ by overall rescaling.  "
},
{
  "id": "section-projective-spin-4-7",
  "level": "2",
  "url": "section-projective-spin.html#section-projective-spin-4-7",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Bargmann's theorem "
},
{
  "id": "section-projective-spin-5-2",
  "level": "2",
  "url": "section-projective-spin.html#section-projective-spin-5-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "spin representations "
},
{
  "id": "section-projective-spin-5-3",
  "level": "2",
  "url": "section-projective-spin.html#section-projective-spin-5-3",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "spinors tensors "
},
{
  "id": "section-projective-spin-5-4",
  "level": "2",
  "url": "section-projective-spin.html#section-projective-spin-5-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "spin group "
},
{
  "id": "section-projective-spin-6-9",
  "level": "2",
  "url": "section-projective-spin.html#section-projective-spin-6-9",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "tensor representations tensors scalars vectors spin representations spinors "
},
{
  "id": "section-projective-spin-6-10",
  "level": "2",
  "url": "section-projective-spin.html#section-projective-spin-6-10",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "bosons fermions "
},
{
  "id": "section-representation-sun-tensors",
  "level": "1",
  "url": "section-representation-sun-tensors.html",
  "type": "Section",
  "number": "5.5",
  "title": "Tensor representations of <span class=\"process-math\">\\(SU(N)\\)<\/span>",
  "body": " Tensor representations of   You should be able to:   Recognize tensors as objects that transform according to representations of .  Determine the dimension of the irreducible representations of by looking at the corresponding tensors.  Show that the defining representation of is pseudo-real.  List the irreducible representations of as tensor representations.     In we studied representations of by looking at how tensors transform under rotations. In this section we use a similar approach to study tensor representations of .    Tensor representations of  Let us start with a brief recap of the construction of tensor representations of in , which applies just as well to tensor representations of . The idea was to construct representations of by constructing objects that transform according to these representations. These objects were called tensors , and denoted by a letter with many indices, for instance: . The number of indices (called the rank of the tensor) tells us how these objects transform under a rotation : If we were to put all independent components of in a column vector, the transformation rule above would define a matrix representation of , which in this case would be the -dimensional tensor product representation .  We also noticed that symmetry properties of the objects under permutations of indices are preserved by the transformation rules (for instance, symmetric tensors are mapped to symmetric tensors). Thus restricting to tensors with specific symmetry properties defines proper invariant subspaces, or subrepresentations. In this way we can build all kinds of tensor representations of . We claimed in that for , all irreducible representations correspond to symmetric traceless tensors, which are indexed by a non-negative integer (the rank of the tensor, or the number of indices), and have dimension .  The case of is very similar. Tensors are still defined by how they transform under -dimensional rotations, as in , but with . For instance, a tensor , as in , transforms in the -dimensional tensor product representation . As for , tensors with particular symmetry properties define subrepresentations of these tensor product representations. However, for irreducible representations are not simply given by symmetric traceless tensors anymore. The study of irreducible representations of in terms of symmetry properties of tensors uses Young tableaux , which we will not discuss in this class (but feel free to research them if you are interested!). The idea is to look at the general tensor product representation , which is generally reducible, and look at how it decomposes as a direct sum of irreducible representations. This involves the study of Clebsch-Gordan coefficients , which is another interesting topic that we will not study in this class.  Let us also remark that we can identify the special representation known as the adjoint representation (which is the exponentiated version of the adjoint representation for the Lie algebra) in terms of tensors for in general. Rank two anti-symmetric tensors transform under the adjoint representation. Indeed, a rank two anti-symmetric tensor has independent components, which is the dimension of the adjoint representation of (also the dimension of the Lie group).    Tensor representations of  Let us now move on to the study of tensor representations of . We now want to construct tensors that transform in certain ways under special unitary transformations . The key difference with is that the matrices are unitary, and, in particular, complex-valued. So the transformations and are different transformations. So we should really construct objects that transform according to products of s and s. More precisely, what we are saying here is that the defining representation of is complex-valued, so we can construct tensor products of with itself, but also with its complex conjugate representation .  There is a neat way of keeping track of objects that transform according to and . We will use upper and lower indices. An object with upper indices will transform according to products of s, while an object with lower indices will transform according to products of s. We can of course also have objects with both lower and upper indices, which will transform accordingly. Concretely, what we are doing is identifying the operation of complex conjugation as raising or lowering an index: This is of course just a notational convention, but it is very useful to keep track of the transformation properties of tensors.  We then denote the components of a unitary matrix by . Its conjugate transpose then has components . With this convention the upshot is that to construct objects with appropriate transformation properties under unitary transformations, we should always sum only over one index that is upper and one that is lower. This follows because of the unitary property that , or, in index notation,   As an example, a tensor transforms as It thus defines the tensor product representation .  The task now is to identify proper invariant subspaces, or subrepresentations, of these tensor representations. Using the exact same argument as for , it is straightforward to show that symmetry properties of tensors with respect to permutations of upper indices and lower indices separately are preserved by the transformation rule. For instance, a tensor that is fully symmetric under permutations of its upper indices is mapped to a tensor that is also fully symmetric under permutations of its upper indices. However, we cannot exchange upper and lower indices; symmetries under such permutations would not be preserved by the transformation rule.  Is there an analog of the trace that was preserved by special orthogonal transformations? Yes, but it must now involve summing over an upper and lower index. Indeed, one sees that, for instance, Therefore, the object transforms like a tensor with one single upper index (i.e. in the defining representation of ). So summing over one upper and one lower index for any tensor creates a subrepresentation. We call this operation taking the trace of a tensor.  Since taking the trace always defines a subrepresentation, to understand irreducible representations of we know that we should look for traceless tensors that have appropriate symmetry properties upstairs and downstairs. In general, the study of irreducible representations from this point of view involves Young tableaux, as already mentioned for . The idea is similar, where we now look at general tensor products and study their decompositions as direct sums of irreducible representations using Clebsch-Gordan coefficients.  We will not discuss Young tableaux in this course, but let us at least enumerate the first few non-trivial tensor representations of :   The first few tensor representations of    Tensor  Symmetry property  Dimension of the representation     -      Anti-symmetric      Symmetric      Traceless ( )      We note that the -dimensional, -dimensional and -dimensional representations also have complex conjugate representations, corresponding to similar tensors but with lower indices. We also note that the representation given by the traceless tensor is the adjoint representation of , which is equivalent to its complex conjugate.    Tensor representations of  We already know the irreducible representations of , since they are in one-to-one correspondence, through exponentiation, with the irreducible representations of its Lie algebra . We already constructed those using the highest weight construction, and obtained an infinite family indexed by a non-negative half-integer , with dimensions . Let us see how those arise from the point of view of tensor representations.  Just as for , it turns out that is very special. In the case of , what was particular about it is that irreducible representations were all given by symmetric traceless tensors. In the case of , it turns out that all irreducible representations are constructed from symmetric tensors with only upper indices . In other words, for , we do not need tensors with lower indices. We will see in a second why.  So all irreducible representations of correspond to fully symmetric tensors . So we obtain an infinite family of irreducible representations, indexed by a non-negative integer . What is the dimension of such a representation? Recall that the indices to can only take values or , since we are considering , and its defining representation is two-dimensional. Thus the independent components of a fully symmetric tensor are: There are exactly of them. So we obtain an infinite family of irreducible representations indexed by a non-negative integer with dimensions . This is exactly what we obtained before with the highest weight construction, if we let with a half-integer. Great!  But why is it that we only have to consider tensors with upper indices for ? Concretely, this means that we are only considering tensor products of the defining representation with itself: we do not consider tensor products with its complex conjugate . Why?  Well, let us look at the defining representation more closely. Recall that it is given by the Pauli matrices : The question is: is the group representation obtained by exponentiating the Pauli matrices complex, real, or pseudo-real (see )? If it was real or pseudo-real, this would mean that it is equivalent to its complex conjugate representation, which would justify only looking at tensor products of with itself (since would be equivalent to ).   The defining representation of is pseudo-real  The defining, two-dimensional, representation of is pseudo-real.    Recall that a representation is real or pseudo-real if it is equivalent to its complex conjugate representation. That is, there exists an invertible matrix such that for all . It is real if is symmetric, and pseudo-real if is anti-symmetric.  The defining representation of is obtained by exponentiating a general real linear combination of Pauli matrices: Then its complex conjugate is: Thus, for some if and only if for the Pauli matrices , .  One can check using matrix multiplication that Pauli matrices satisfy the property that Since and are real-valued, it thus follows that As for , we see that , and thus Thus, if we set , and hence , we get that as required. Finally, since is anti-symmetric, we conclude that the defining representation of is pseudo-real.   This is the key property that makes special. Since its defining representation is pseudo-real, that is, we do not need to consider tensor products involving both and , since Concretely, what this means is that we only need to consider tensors with upper indices for .  Note that this is certainly not true for in general though. The defining representation is pseudo-real only for . For , the defining representation is complex.    Tensor representations of  Let us now look at . In this case, the defining representation is complex, and we need to consider general tensor products  For , the statement is that all irreducible representations are given by traceless tensors that are fully symmetric upstairs and downstairs individually . That is, tensors of the form that are traceless and fully symmetric under permutations of the and the separately.  Thus we conclude that irreducible representations of are indexed by two non-negative integers , corresponding to the number of upper and lower indices respectively. What is the dimension of such a representation?   Dimension of irreducible representations of  A traceless tensor that is fully symmetric under permutations of the and the separately has independent components. Thus, the dimension of the irreducible representation of is .    A tensor that is fully symmetric under permutations of the and the separately has independent components. We then need to impose the tracelessness condition, which will impose a number of constraints. Let us count the number of constraints, which are independent, and then subtract this number from the number above to get the number of independent components of a traceless tensor that is fully symmetric upstairs and downstairs.  To impose that a tensor is traceless, we need to sum over one upper and one lower index. We can choose any of those, since the tensor is fully symmetric upstairs and downstairs. Thus we need to impose the conditions How many constraints does this give? Well, the indices and can take any values here. So the number of constraints is the number of independent components of a tensor with upper indices and lower indices that is fully symmetric upstairs and downstairs. By , this is   Therefore, the number of independent components of a traceless tensor that is fully symmetric under permutations of the and the separately is minus , that is,    To end this section, let us list the first few irreducible representations of in terms of the integers . We write the representation in terms of its dimension, and give its name when appropriate.   The first few irreducible representations of     Representation (name)     (trivial)     (fundamental)     (anti-fundamental)             (adjoint)             In fact, there is an interesting story here. In the early 1960s, nine short-lived baryonic particles had been observed. They all shared similar properties and masses. So it was believed that those should live in some irreducible representation of the symmetry group of the theory. Using the fact that 8 spin 0 mesons and 8 spin 1\/2 baryons had been observed, Gell-Mann proposed that the symmetry group of the strong force should be , and that those came in the adjoint representation of . Then, since there is no -dimensional irreducible representation for , he made the striking prediction that there should be a 10th short-lived baryonic particle with properties and mass similar to the nine other ones, so that they transformed in the -dimensional irreducible representation of . The missing particle was soon found. Gell-Mann's prediction is a remarkable achievement of representation theory in particle physics!   "
},
{
  "id": "section-representation-sun-tensors-2",
  "level": "2",
  "url": "section-representation-sun-tensors.html#section-representation-sun-tensors-2",
  "type": "Objectives",
  "number": "5.5",
  "title": "",
  "body": " You should be able to:   Recognize tensors as objects that transform according to representations of .  Determine the dimension of the irreducible representations of by looking at the corresponding tensors.  Show that the defining representation of is pseudo-real.  List the irreducible representations of as tensor representations.   "
},
{
  "id": "section-representation-sun-tensors-4-4",
  "level": "2",
  "url": "section-representation-sun-tensors.html#section-representation-sun-tensors-4-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Young tableaux Clebsch-Gordan coefficients "
},
{
  "id": "section-representation-sun-tensors-5-10",
  "level": "2",
  "url": "section-representation-sun-tensors.html#section-representation-sun-tensors-5-10",
  "type": "Table",
  "number": "5.5.1",
  "title": "The first few tensor representations of <span class=\"process-math\">\\(SU(N)\\)<\/span>",
  "body": " The first few tensor representations of    Tensor  Symmetry property  Dimension of the representation     -      Anti-symmetric      Symmetric      Traceless ( )     "
},
{
  "id": "lemma-su2-pseudoreal",
  "level": "2",
  "url": "section-representation-sun-tensors.html#lemma-su2-pseudoreal",
  "type": "Lemma",
  "number": "5.5.2",
  "title": "The defining representation of <span class=\"process-math\">\\(SU(2)\\)<\/span> is pseudo-real.",
  "body": " The defining representation of is pseudo-real  The defining, two-dimensional, representation of is pseudo-real.  "
},
{
  "id": "section-representation-sun-tensors-6-8",
  "level": "2",
  "url": "section-representation-sun-tensors.html#section-representation-sun-tensors-6-8",
  "type": "Proof",
  "number": "5.5.3.1",
  "title": "",
  "body": " Recall that a representation is real or pseudo-real if it is equivalent to its complex conjugate representation. That is, there exists an invertible matrix such that for all . It is real if is symmetric, and pseudo-real if is anti-symmetric.  The defining representation of is obtained by exponentiating a general real linear combination of Pauli matrices: Then its complex conjugate is: Thus, for some if and only if for the Pauli matrices , .  One can check using matrix multiplication that Pauli matrices satisfy the property that Since and are real-valued, it thus follows that As for , we see that , and thus Thus, if we set , and hence , we get that as required. Finally, since is anti-symmetric, we conclude that the defining representation of is pseudo-real.  "
},
{
  "id": "section-representation-sun-tensors-7-5",
  "level": "2",
  "url": "section-representation-sun-tensors.html#section-representation-sun-tensors-7-5",
  "type": "Lemma",
  "number": "5.5.3",
  "title": "Dimension of irreducible representations of <span class=\"process-math\">\\(SU(3)\\)<\/span>.",
  "body": " Dimension of irreducible representations of  A traceless tensor that is fully symmetric under permutations of the and the separately has independent components. Thus, the dimension of the irreducible representation of is .  "
},
{
  "id": "section-representation-sun-tensors-7-6",
  "level": "2",
  "url": "section-representation-sun-tensors.html#section-representation-sun-tensors-7-6",
  "type": "Proof",
  "number": "5.5.4.1",
  "title": "",
  "body": " A tensor that is fully symmetric under permutations of the and the separately has independent components. We then need to impose the tracelessness condition, which will impose a number of constraints. Let us count the number of constraints, which are independent, and then subtract this number from the number above to get the number of independent components of a traceless tensor that is fully symmetric upstairs and downstairs.  To impose that a tensor is traceless, we need to sum over one upper and one lower index. We can choose any of those, since the tensor is fully symmetric upstairs and downstairs. Thus we need to impose the conditions How many constraints does this give? Well, the indices and can take any values here. So the number of constraints is the number of independent components of a tensor with upper indices and lower indices that is fully symmetric upstairs and downstairs. By , this is   Therefore, the number of independent components of a traceless tensor that is fully symmetric under permutations of the and the separately is minus , that is,   "
},
{
  "id": "section-representation-sun-tensors-7-8",
  "level": "2",
  "url": "section-representation-sun-tensors.html#section-representation-sun-tensors-7-8",
  "type": "Table",
  "number": "5.5.4",
  "title": "The first few irreducible representations of <span class=\"process-math\">\\(SU(3)\\)<\/span>",
  "body": " The first few irreducible representations of     Representation (name)     (trivial)     (fundamental)     (anti-fundamental)             (adjoint)            "
},
{
  "id": "section-SM-GUT",
  "level": "1",
  "url": "section-SM-GUT.html",
  "type": "Section",
  "number": "5.6",
  "title": "The Standard Model of particle physics and GUTs",
  "body": " The Standard Model of particle physics and GUTs   You should be able to:   Recognize that particles of the Standard Model can be labelled as representations of the gauge group .  State the general idea, from the perspective of representation theory, of Grand Unified Theories (GUTs).     We are now ready to do some cool physics and see how particles in the Standard Model can be labeled by representations, and how the idea of Grand Unified Theories (GUTs) then naturally arises.    The Standard Model of particle physics  In this section we summarize some representation-theoretic aspects of the Standard Model in particle physics. For more on the mathematical formulation of the Standard Model, see for instance this Wikipedia page .  It has been emphasized a number of times in this course that states of a quantum mechanical system can be labeled using irreducible representations of the group of symmetries. In quantum field theory, these states correspond to particles. So in particle physics, we can label particles in terms of how they transform under the group of symmetries, i.e., in terms of the corresponding representations.  There are two sources of symmetries in the Standard Model of particle physics. One is the Lorentz group (or Poincaré group) corresponding to symmetries of spacetime. So we can label particles according to how they transform under the Lorentz group. We have not seen yet the representations of the Lorentz group, but, roughly speaking, they are similar to the representations of . In particular, this source of symmetry gives rise to the spin of a particle, which tells us in which representation of the Lorentz group it transforms.  Another source of symmetries is the gauge group of the Standard Model, which is a group of transformations of the theory that leaves the physics invariant (such as the transformations of the electromagnetic potential in electromagnetism). It turns out that the gauge group of the Standard Model is . The factor comes from the electroweak force, while the factor corresponds to the strong force. Therefore, particles are labeled by how they transform under this gauge group: in other words, they are labeled by representations of , and .  Recall that the irreducible representations of are all one-dimensional (since is abelian), and take the form with and an integer. So they are indexed by an integer, which we call the charge. It is customary in the Standard Model to specify this charge as being the so-called weak hypercharge , which is not quite an integer, but rather a rational number.  So we usually specify a representation of as , where is the -dimensional representation of , is the -dimensional representation of , and is the weak hypercharge. With this notation, we can list the particles of the Standard Model, with their spin (representation of the Lorentz group) and their representation under . The following standard table is pretty much taken from Wikipedia .   The Standard Model of particle physics    Particle  Name  Representation    Spin       boson      boson      gluon     Spin       left-handed quark      left-handed antiquark (up)      left-handed antiquark (down)      left-handed lepton      left-handed antilepton     Spin       Higgs boson      What is pretty cool is that you should now understand what the notation stands for, and be able to read this table!  A few things to note:   The spin particles, which correspond to the gauge bosons (that carry forces), all come in the adjoint representations of , and . This is a general feature; gauge bosons generally transform according to the adjoint representation.  The matter particles, i.e. those that compose matter, such as electrons, muons, quarks, etc., all correspond to spin particles (i.e. they are spinors).  The Higgs boson is the only spin particle.  However, with the recent discovery of neutrino masses and neutrino oscillations, it is generally believed that one more particle should be added to the Standard Model, which would be responsible for giving masses to the neutrinos. This particle is the right-handed neutrino , which would transform according to the trivial representation . The existence of the right-handed neutrino has not been confirmed experimentally however.   This is all very cool. But, from a theoretical physics viewpoint, the representations that appear in the Standard Model appear rather random. Why are there particles transforming in the representation, but not in, say, the representation? Who chose this seemingly random list of representations?  One answer to this question could be that there is no answer, and that this is just what Nature says. That is a fine answer. But often, when there is something that seems rather random or mysterious, this means that we are missing something. And going a little deeper into representation theory, one sees that indeed, these representations are not random. This is the fundamental idea behind Grand Unified Theories (GUTs).    GUT  The idea of GUTs is that perhaps the gauge group of the Standard Model is in fact larger than , but is somehow broken to at some higher energy scale. Why would that be a good idea? You will see!  Perhaps the simplest embedding of as a subgroup of a larger group is This embedding can be seen in terms of the defining representations. Roughly speaking, one constructs a subgroup of special unitary matrices by looking at those that are block diagonal, with a block with determinant one ( ) and a block with determinant one ( ). You also include diagonal matrices of the form with , which generate a copy of .  Now given irreducible representations of , one can restrict to the subgroup . Those will generally now be reducible representations of the subgroup. One can work out how those decompose as direct sums of irreducible representations of the subgroup. Such restriction and decomposition are called branching rules in physics, and some textbooks include tons of tables of such branching rules (see for instance Slansky's review Group Theory for Unified Model Building ).  Let us then look at the simplest irreducible representations of . We know what those are: they are the tensor representations that we constructed earlier. Here are the first few, with how they decompose as direct sums of irreducible representations of the subgroup : The last representation is the adjoint representation, whose decomposition always includes the adjoint representation of the subgroup, and extra stuff.  Now the really cool thing here is that all the seemingly random representations corresponding to the matter content of the Standard Model (see ) are in fact the irreducible representations that appear in the decomposition of the representation of ! (Note that the weak hypercharge in the decomposition above has been rescaled by in comparison with , which is just a choice of convention.) Thus the representations do not appear so random anymore. This is so nice that it cannot simply be a coincidence.  As for the other particles of the Standard Model, the gauge bosons arise from the decomposition of the adjoint of , and the Higgs arises from the and . The right-handed neutrino, if observed, would need to be added as coming from the trivial representation of  This is what motivated Georgi and Glashow to try to come up with a gauge theory based on that would underlie the Standard Model. However, the simplest such models run into trouble; for instance, they predict proton decay with a lifetime that is too short to be consistent with experiments (proton decay has never been observed). But this just means that the simple Georgi-Glashow model cannot be correct. The beauty of the representation-theoretic unification may appear in a different context. It is just too nice to be coincidental.    GUT  In fact, one can keep going and look at further embeddings into larger gauge groups. The next level of embedding consists in looking at the subgroup As you will see, things become even nicer!  As before, we look at irreducible representations of , and see how their restriction to the subgroup decomposes as a direct sum of irreducible representations of the subgroup. The first few non-trivial representations (we include the spin representation ) decompose as follows:   Amazingly, all the matter content, including the right-handed neutrino , arises from the decomposition of a single representation, the spin representation of ! Isn't that amazing? This cannot be a coincidence.  As for the rest of the particles, the gauge bosons, as always, come from the decomposition of the adjoint of , while the Higgs comes from the of .  The GUTs do not suffer from the proton decay problem of . However, they have other issues, such as the so-called doublet-triplet splitting problem .  Nevertheless, the point here is that the representation-theoretic unification of the particles of the Standard Model is really quite elegant. What it points to is that the larger groups and\/or may perhaps play a role in whatever theory of physics goes beyond the Standard Model. If this is the case, it would be a tremendous achievement of representation theory in particle physics.    Beyond  Why stop at ? In fact, there is a natural chain of embeddings: where are exceptional Lie groups. The fundamental representation of is -dimensional, and it turns out that for the subgroup it decomposes as In particular, it now gives rise to not only the matter content of the Standard Model ( ), but also the Higgs ( ). All those unify into a single representation of ! Let me state that one more time: all the matter content of the Standard Model, including the Higgs and the right-handed neutrino, combine into the fundamental representation of . Wow!  As for the gauge bosons, as always, they come from the decomposition of the adjoint of .  Why then stop at ? Well, now there is a good reason to stop. is the only exceptional group that has complex representations, and those are needed to give rise to chiral fermions as in the Standard Model through standard symmetry breaking by a mechanism of Higgs-type. So standard GUT theories must somehow stop at . It is no good to try to construct standard GUT theories with gauge group larger than . In any case, all the matter content has already unified into a single representation, so there is no reason really to look at larger gauge groups.  However, in string theory we can go further, and in fact we often must. But in string theory we can break symmetries using other mechanisms, such as string mechanisms, so we are allowed to go further. In fact, some flavours of string theory (such as heterotic string theory) naturally come with an gauge group. So it seems like this representation-theoretic unification does take place in string theory, at least in some string models. Of course, we do not know yet whether string theory is a valid description of Nature. But it is quite nice that it naturally gives rise to a representation-theoretic unification of the particles of the Standard Model.  In any case, I hope that I have convinced you in this section that representation theory is essential to understand the Standard Model of particle physics. And that it points towards some sort of unification of the matter content into representations of a larger gauge group, which, if physically correct, would be a striking prediction of representation theory.   "
},
{
  "id": "section-SM-GUT-2",
  "level": "2",
  "url": "section-SM-GUT.html#section-SM-GUT-2",
  "type": "Objectives",
  "number": "5.6",
  "title": "",
  "body": " You should be able to:   Recognize that particles of the Standard Model can be labelled as representations of the gauge group .  State the general idea, from the perspective of representation theory, of Grand Unified Theories (GUTs).   "
},
{
  "id": "table-standard-model",
  "level": "2",
  "url": "section-SM-GUT.html#table-standard-model",
  "type": "Table",
  "number": "5.6.1",
  "title": "The Standard Model of particle physics",
  "body": " The Standard Model of particle physics    Particle  Name  Representation    Spin       boson      boson      gluon     Spin       left-handed quark      left-handed antiquark (up)      left-handed antiquark (down)      left-handed lepton      left-handed antilepton     Spin       Higgs boson     "
},
{
  "id": "section-lorentz",
  "level": "1",
  "url": "section-lorentz.html",
  "type": "Section",
  "number": "5.7",
  "title": "Representations of the Lorentz group",
  "body": " Representations of the Lorentz group   You should be able to:   Construct the ordinary and spin representations of by looking at its spin group.  Recognize the representations of the Lorentz group, and determine which ones are spin representations.     So far we studied representations of , and ordinary and spin representations for . But the symmetry group of spacetime in special relativity is the Lorentz group, which is composed of Lorentz transformations. Thus in quantum field theory, which is the unique formalism that naturally combines quantum mechanics and special relativity, we want to think of our fields in terms of how they transform under the Lorentz group. That is, we want to think of them in terms of representations of the Lorentz group. This is what we study in this section.    Representations of   Before we look at the Lorentz group it is instructive to look at the group of rotations in four dimensions, . This is because the Lorentz group is also a group of rotations in four dimensions, but with respect to the Minkowski metric instead of the Euclidean metric. As a result, many of the properties of representations of carry through to the Lorentz group .   More precisely, in this section we focus on the component of that is connected to the identity, which is often denoted by . This is the group that is physically represented in terms of Lorentz transformations of spacetime. To avoid cluttering notation in the following we will denote this component by , but keep in mind that we always only consider its component connected to the identity.     The spin group  The double cover of is the spin group . We know that the representations of all descend to either ordinary or spin representations of , depending on whether they assign the same matrix to the elements of the kernel of the map (if they do, they descend to ordinary representations; if they do not, they descend to spin representations). Thus, to understand the representations of , we want to study representations of .  In the case of , we found that , which was nice and easy. It turns out that is also isomorphic to a nice and easy group: .   Note that the spin groups in general are not necessarily isomorphic to such nice and easy groups. But there are such isomorphisms for small enough . For instance, .   How can we see that ? Intuitively, one can think of it as follows. The group is in fact the unit three-sphere as a manifold, as we saw in . In other words, an element of corresponds to a point on , that is, a point in that satisfies the equation Thus, specifying an element of the product group is equivalent to specifying two elements of , or, in other words, two points on the three-sphere . But the group of symmetries of a three-sphere is the group of rotations in four dimensions. Thus, these two points will be related by a rotation. In summary, to an element of , we can assign an element of , corresponding to the rotation that brings the first point on to the second. Finally, one sees that this mapping is not one-to-one, since the two points and the opposite points will be mapped to the same rotation in .  From the point of view of Lie algebras, the statement that is a double cover of implies that they must share the same Lie algebra (the Lie algebra of a product group is the direct sum of the Lie algebras of the individual factors). Let us see this explicitly.   The isomorphism between and  The Lie algebra is isomorphic to the Lie algebra .    Following along the same lines as we did for and , we can find an explicit description of the Lie algebra . It is six-dimensional, and there is a natural choice of basis, which we denote by with , with the bracket: To see the isomorphism with the Lie algebra , we do a change of basis. We define a new basis It is straightforward to check that the bracket becomes, in this new basis, We recognize that the and the generate two copies of the Lie algebra. Moreover, those commute, and hence the Lie algebra is a direct sum . We conclude that      Representations of  Now that we have established that , we can find the irreducible representations of . The irreducible representations of are given by tensor products of irreducible representations and of . But from , we already know the irreducible representations of . There is an infinite tower of finite-dimensional irreducible representations, indexed by a non-negative half-integer , of dimension . Therefore, the irreducible representations of are indexed by two non-negative half-integers and , and have dimensions .  We know that all these representations descend to either ordinary irreducible representations of , or spin representations. We also know that all irreducible ordinary and spin representations of arise from irreducible representations of . So to conclude our study of representation theory of , all we need to do is determine which of the representations above descend to ordinary representations of , and which descend to spin representations.   Representations of  The finite-dimensional irreducible projective representations of are indexed by two non-negative half-integers and and have dimensions . They are ordinary representations if , and spin representations otherwise.    We will simply give a rough argument here. To determine whether a representation of descends to an ordinary representation of , we look at the kernel of the double covering . If the given representation assigns the same matrix to all elements of the kernel, then it descends to an ordinary representation of . If it doesn't, it descends to a spin representation of .  The kernel of the double covering is . Its non-trivial element is given by the tensor product of the two non-trivial elements in the kernel of the mapping that we studied before. In terms of the fundamental representation of given by special unitary matrices, the kernel of was given by the two matrices , where is the identity matrix. For the mapping , the kernel is then given by the tensor products .  Let us continue with this particular representation. It corresponds to . It is a four-dimensional representation of . Does it descend to an ordinary representation of ? To the identity element it assigns the matrix , which is of course the identity matrix. To the non-trivial element in the kernel, it assigns the matrix given by the tensor product which is again the identity matrix. Therefore, it descends to an ordinary representation of : it is in fact the fundamental representation of (which is interestingly built by taking the tensor product of two copies of the spin- representation of ).  In general, the non-trivial element of the kernel is given by the matrix obtained as the tensor product , where we use the notation of . Recall that for a given irreducible representation of indexed by a half-integer (that is not an integer), the matrix is a diagonal matrix with entries that are half-integers (but not integers). Thus becomes minus the identity matrix. If is an integer, then is a diagonal matrix with integer entries, and hence is the identity matrix. Therefore, since minus signs cancel in the tensor product, we conclude that a representation of descends to an ordinary representation if and only if is an integer. It is spin otherwise.   In the case of , we showed in that the -dimensional spin representation of , which descends from the fundamental representation of , is pseudo-real. For , we have found two lowest-dimensional spin representations, the and , which also have dimension . One can ask: are those complex conjugates of each other, or are they both independently real or pseudo-real?  We will not prove this here, but it turns out that for , the two -dimensional spin representations are pseudo-real. In fact, there is a nice classification result about spin representations of in general. One needs to distinguish between and . For , there are always two lowest-dimensional spin representations, and they have dimension . For , there is only one lowest-dimensional spin representation, and it has dimension . The type of these spin representations (complex, real or pseudo-real) is summarized in the table below. It turns out that the pattern is periodic, with periodicity eight. So, if we write for some integers and , then the type of spin representations depends only on .   Spin representations for               Type  Real  Real  Complex  Pseudo-real  Pseudo-real  Pseudo-real  Complex  Real     To end this section, let us check that the table is consistent with what we have found so far. corresponds to and , which says that the one -dimensional spin representation is pseudo-real, which is what we have found. For , we have and , and hence from the table we conclude that the two -dimensional spin representations are pseudo-real, which is indeed what we stated above. Great!     Representation theory of the Lorentz group  This is all very nice, but what does it have to do with the Lorentz group ? The Lorentz group is certainly more complicated. For instance, it is non-compact, which implies that it has no non-trivial finite-dimensional unitary representations. Fortunately, it is however still semi-simple, so all representations are equivalent to direct sums of irreducible representations. So we only need to care about irreducible representations. In any case, at the level of Lie algebras, the irreducible representations of are indexed in a way very similar to those of . Let us see why.  The Lie algebra was presented in . It turns out that the Lie algebra of the Lorentz group is very similar. It is also six-dimensional, and can be written in terms of generators with as The only difference with is the sign in the bracket . This sign is however quite important.  To determine the representations of , we want to construct its double cover, as we did for . Let us first do it at the level of Lie algebras. As in , we want to find a change of basis to construct an isomorphism of Lie algebras.  The key is to realize that if we do a change of basis , the brackets in become exactly equal to those in . But we are only allowed to do such a change of basis if we consider the complexified Lie algebra , that is, we consider the complex vector space with basis given by the . We denote this complex Lie algebra as . Thus what we have found is that the complexified Lie algebras and are isomorphic. In particular, doing the change of basis as for , we conclude that But in the end we want to work with the real Lie algebra . So we want to turn the right-hand side into the complexification of a single Lie algebra (instead of a direct sum of complex Lie algebras).  To do so we proceed through a sequence of isomorphisms of Lie algebras. The key is the isomorphism , which can be checked from the commutation relations of those. Then we get: where in the last line we mean the complexification of the real Lie algebra associated to the Lie group .  As a result, we get , which is an isomorphism between the complexifications of two Lie algebras. Upon restriction to the real Lie algebras this becomes the isomorphism Thus the Lie groups and share the same Lie algebra.  It turns out that is simply connected, and is in fact the universal cover of . Moreover, the map is a double covering, and hence . We have found the spin group ! Thus all finite-dimensional irreducible projective representations of descend from irreducible finite-dimensional representations of  What are the irreducible representations of ? Well, it is easier to work at the level of Lie algebras. I will be rather sketchy here for brevity. The isomorphisms are very useful. First, it turns out that the complex representations of the complexification are in one-to-one correspondence with the real representations of . Thus, the latter are in one-to-one correspondence with the complex representations of . But those are equivalent to the representations we constructed earlier when we studied . They are indexed by two half-integers and and have dimensions . Therefore, the same is true of the real irreducible representations of .  It turns out that as for , the representations with descend to ordinary irreducible representations of , while the other ones are spin. The and are the two -dimensional spin representations; the is the four-dimensional representation (which corresponds to how a four-vector in spacetime transforms).  As for , we can ask whether the spin representations are real, pseudo-real, or complex. It turns out that for , the two -dimensional spin representations are in fact complex conjugates of each other. This is one key difference with , in which case they were pseudo-real.  In fact, the table can be generalized for arbitrary special orthogonal groups . The type of spin representations is again periodic with periodicity eight, but it now depends on mod . We get the following generalized table, which reduces to for .   Spin representations for    mod            Type  Real  Real  Complex  Pseudo-real  Pseudo-real  Pseudo-real  Complex  Real      "
},
{
  "id": "section-lorentz-2",
  "level": "2",
  "url": "section-lorentz.html#section-lorentz-2",
  "type": "Objectives",
  "number": "5.7",
  "title": "",
  "body": " You should be able to:   Construct the ordinary and spin representations of by looking at its spin group.  Recognize the representations of the Lorentz group, and determine which ones are spin representations.   "
},
{
  "id": "section-lorentz-4-2-2",
  "level": "2",
  "url": "section-lorentz.html#section-lorentz-4-2-2",
  "type": "Remark",
  "number": "5.7.1",
  "title": "",
  "body": " More precisely, in this section we focus on the component of that is connected to the identity, which is often denoted by . This is the group that is physically represented in terms of Lorentz transformations of spacetime. To avoid cluttering notation in the following we will denote this component by , but keep in mind that we always only consider its component connected to the identity.  "
},
{
  "id": "section-lorentz-4-3-4",
  "level": "2",
  "url": "section-lorentz.html#section-lorentz-4-3-4",
  "type": "Remark",
  "number": "5.7.2",
  "title": "",
  "body": " Note that the spin groups in general are not necessarily isomorphic to such nice and easy groups. But there are such isomorphisms for small enough . For instance, .  "
},
{
  "id": "section-lorentz-4-3-7",
  "level": "2",
  "url": "section-lorentz.html#section-lorentz-4-3-7",
  "type": "Lemma",
  "number": "5.7.3",
  "title": "The isomorphism between <span class=\"process-math\">\\(\\mathfrak{so}(4)\\)<\/span> and <span class=\"process-math\">\\(\\mathfrak{su}(2) \\oplus \\mathfrak{su}(2)\\)<\/span>.",
  "body": " The isomorphism between and  The Lie algebra is isomorphic to the Lie algebra .  "
},
{
  "id": "section-lorentz-4-3-8",
  "level": "2",
  "url": "section-lorentz.html#section-lorentz-4-3-8",
  "type": "Proof",
  "number": "5.7.1.1.1",
  "title": "",
  "body": " Following along the same lines as we did for and , we can find an explicit description of the Lie algebra . It is six-dimensional, and there is a natural choice of basis, which we denote by with , with the bracket: To see the isomorphism with the Lie algebra , we do a change of basis. We define a new basis It is straightforward to check that the bracket becomes, in this new basis, We recognize that the and the generate two copies of the Lie algebra. Moreover, those commute, and hence the Lie algebra is a direct sum . We conclude that   "
},
{
  "id": "section-lorentz-4-4-4",
  "level": "2",
  "url": "section-lorentz.html#section-lorentz-4-4-4",
  "type": "Theorem",
  "number": "5.7.4",
  "title": "Representations of <span class=\"process-math\">\\(SO(4)\\)<\/span>.",
  "body": " Representations of  The finite-dimensional irreducible projective representations of are indexed by two non-negative half-integers and and have dimensions . They are ordinary representations if , and spin representations otherwise.  "
},
{
  "id": "section-lorentz-4-4-5",
  "level": "2",
  "url": "section-lorentz.html#section-lorentz-4-4-5",
  "type": "Proof",
  "number": "5.7.1.2.1",
  "title": "",
  "body": " We will simply give a rough argument here. To determine whether a representation of descends to an ordinary representation of , we look at the kernel of the double covering . If the given representation assigns the same matrix to all elements of the kernel, then it descends to an ordinary representation of . If it doesn't, it descends to a spin representation of .  The kernel of the double covering is . Its non-trivial element is given by the tensor product of the two non-trivial elements in the kernel of the mapping that we studied before. In terms of the fundamental representation of given by special unitary matrices, the kernel of was given by the two matrices , where is the identity matrix. For the mapping , the kernel is then given by the tensor products .  Let us continue with this particular representation. It corresponds to . It is a four-dimensional representation of . Does it descend to an ordinary representation of ? To the identity element it assigns the matrix , which is of course the identity matrix. To the non-trivial element in the kernel, it assigns the matrix given by the tensor product which is again the identity matrix. Therefore, it descends to an ordinary representation of : it is in fact the fundamental representation of (which is interestingly built by taking the tensor product of two copies of the spin- representation of ).  In general, the non-trivial element of the kernel is given by the matrix obtained as the tensor product , where we use the notation of . Recall that for a given irreducible representation of indexed by a half-integer (that is not an integer), the matrix is a diagonal matrix with entries that are half-integers (but not integers). Thus becomes minus the identity matrix. If is an integer, then is a diagonal matrix with integer entries, and hence is the identity matrix. Therefore, since minus signs cancel in the tensor product, we conclude that a representation of descends to an ordinary representation if and only if is an integer. It is spin otherwise.  "
},
{
  "id": "table-spin-son",
  "level": "2",
  "url": "section-lorentz.html#table-spin-son",
  "type": "Table",
  "number": "5.7.5",
  "title": "Spin representations for <span class=\"process-math\">\\(SO(8 k + m)\\)<\/span>",
  "body": " Spin representations for               Type  Real  Real  Complex  Pseudo-real  Pseudo-real  Pseudo-real  Complex  Real    "
},
{
  "id": "table-spin-sopq",
  "level": "2",
  "url": "section-lorentz.html#table-spin-sopq",
  "type": "Table",
  "number": "5.7.6",
  "title": "Spin representations for <span class=\"process-math\">\\(SO(p,q)\\)<\/span>",
  "body": " Spin representations for    mod            Type  Real  Real  Complex  Pseudo-real  Pseudo-real  Pseudo-real  Complex  Real    "
},
{
  "id": "section-poincare",
  "level": "1",
  "url": "section-poincare.html",
  "type": "Section",
  "number": "5.8",
  "title": "Unitary representations of the Poincaré group",
  "body": " Unitary representations of the Poincaré group   You should be able to:   Sketch how unitary irreducible representations of the Poincaré group are constructed using little groups.  State Wigner's classification of non-negative energy unitary irreducible representations of the Poincaré group.     In the previous section we studied finite-dimensional representations of the Lorentz group. As we saw, because the Lorentz group is non-compact, none of its non-trivial finite-dimensional representations are unitary, since there is no non-trivial unitary finite-dimensional representation. But in quantum mechanics and in particle physics in general, we are interested in unitary representations. The reason is that the representations act on the Hilbert space of states, i.e. they tell us how wave-functions transform. Since the norm squared of the wave-function gives the probability that the system is observed in a given state, we want the representations to preserve the norm squared, or, in other words, to preserve the inner product. That is, we want unitary representations.  Moreover, the symmetry group of spacetime is larger than the Lorentz group: it also includes translations. This is the so-called Poincaré group (also called inhomogeneous Lorentz group in older references). Putting this together, in particle physics we can in fact identify particles by how they transform under the group of symmetries. So we think of particles as irreducible unitary representations of the Poincaré group. More precisely, since wave-functions are only defined up to scale, we allow irreducible unitary projective representations. This is what we study in this section.    The Poincaré group  Let us start by recalling the main features of the Poincaré group. The Poincaré group acts on a four-dimensional spacetime with coordinates as where are the components of a Lorentz transformation. Thus the Poincaré group includes both Lorentz transformations and translations.  We can extract the Lie algebra of the Poincaré group as usual. It is -dimensional. A convenient choice of basis uses the generators for the Lorentz transformations, and four generators for the translations. The commutation relations can be written as where are the components of the Minkowski metric (i.e. the diagonal matrix ).   The generators for Lorentz transformations are connected to the generators of rotations and boosts introduced in by where we raised indices using the Minkowski metric as usual.     Wigner's classification   The goal of this section is to classify unitary representations of the Poincaré group. First, since the group is non-compact, we know that the only finite-dimensional unitary representation is the trivial representation. So all non-trivial unitary representations are infinite-dimensional.  The classification of unitary representations of the Poincaré group is known as Wigner's classification , since it was originally achieved in Wigner's famous paper On unitary representations of the inhomogeneous Lorentz group . This is a very nice paper in fact, have a look!  More precisely, Wigner was interested in representations that are physical, and may correspond to physical particles. Thus, what he classified are irreducible unitary representations that have non-negative, real, mass ( ) - negative mass representations are not expected to be physical. We will see in a second how mass arises from the point of view of representations of the Poincaré group.  The method that he used is the method of induced representations, also known as the method of little groups in physics. In this approach, one constructs the representations of a group starting from the representations of a subgroup. We will not explain how the method of induced representations works in these notes, but will simply go through the main steps in the context of the Poincaré group. We will be very hand-wavy, but I suppose that's ok. For more information one could for instance refer to these lecture notes .  The starting point is to consider the subgroup of the Poincaré group consisting of translations. From the point of view of Lie algebras, we consider the subspace generated by the translation generators . Those generators commute, and hence can be simultaneously diagonalized. We pick an eigenvector , with (real) eigenvalues :    We note in passing that the Poincaré algebra has two Casimir invariants. One of them is and the other is constructed as with  is known as the Pauli-Lubanski pseudovector . In any case, since those are Casimir invariants, we can label the irreducible representations by the eigenvalues of these operators. In particular, the eigenvalue of on the state is What this means is that the mass squared  is one of the labels for representations of the Poincaré group. Thus mass appears naturally in this context; it is one of the labels that specify the representations of the Poincaré group.   In any case, going back to the classification, we fix an eigenvector , with eigenvalues . The idea of the method of little groups is to now consider the subgroup of the Poincaré group that leaves invariant: this is called the little group (in mathematics, it is called the stabilizer subgroup ). The idea of the method is to induce unitary irreducible representations of the whole group from the unitary irreducible representations of the little group. In other words, we classify the states with a fixed momentum in terms of the unitary irreducible representations of the little group.  Concretely, we need to separate the classification into three cases, depending on the choice of starting eigenvector :  Positive mass , in which case we choose to have eigenvalues (that is, we use Lorentz transformations to bring ourselves to the rest frame of the particle);  Zero mass but with non-zero , in which case we choose to have eigenvalues , ;  Zero mass and zero eigenvalues .  The next step is to determine the little group for each of these cases, and classify the irreducible representations of the little groups.    Zero mass and zero momentum  Let us start with the case and . In this case, the little group that leaves fixed is the whole Lorentz group. But we know that its only finite-dimensional unitary representation is the trivial representation. Thus what this case corresponds to is the trivial representation for the Poincaré group. We call a state that transforms according to that representation the vacuum , since it is invariant under all symmetries of the Poincaré group.    Positive mass  Next, let us consider the case where and we are in the rest frame of the particle, that is, . In this case, the little group is the subgroup of the Poincaré group that leaves invariant. It turns out that this is given by the group of rotations in three-dimensional space, that is, .  Nice! Because we already know the irreducible unitary projective representations of . We know that there is an infinite family of them, indexed by a non-negative half-integer called the spin, and with dimensions . We know that when we get an ordinary representation, while when we get a spin representation.  Thus, massive particles are classified by an irreducible representation of , identified by its spin , which is half-integer.    Zero mass with non-zero  Let us now do the case of massless particles, but with non-zero . We choose a frame such that .  The little group here that fixes is not so obvious to see. But it turns out to be given by the special Euclidean group , which consists of rotations and translations in two dimensions (with Euclidean signature). Thus, to complete Wigner's classification, we need to understand the unitary representations of .  The Lie algebra associated to the special Euclidean group is three-dimensional. One generator is the generator of infinitesimal rotations, with the two other generators and being generators of infinitesimal translations. The commutation relations are: We are interested in irreducible unitary representations of .  Since is non-compact, all its non-trivial unitary representations are infinite-dimensional. But they come in two types: so-called finite spin representations and continuous spin representations .  The easiest way to construct representations of is to in fact use the method of induced representations again. In this case, we consider the subspace of the Lie algebra generated by translations, and pick an eigenstate with eigenvalues under translations: We then consider the two cases with either or .  In the case, the little group is the group of rotations . Thus irreducible unitary representations of in this case are induced from the unitary irreducible representations of , which are all one-dimensional, and indexed by an integer which we call the helicity . In fact, since we also allow spin representations (more precisely, the little group should have been the double cover of ), we allow the helicity to be a half-integer.  In the case where , we choose a frame such that . The little group is , which is trivial. In fact, this case gives rise to so-called continuous spin (or infinite spin ) representations. There are two of them here. We will not comment further on this, since those do not appear to be physical.    The end result of Wigner's classification  The end result of the classification is rather remarkable. What it says is that unitary irreducible representations of the Poincaré group, which we call particles in physics, are indexed by two parameters: a continuous parameter , that we call the mass of the particle , and a discrete parameter or , which we call the spin or helicity of a particle. More precisely, focusing on the case of non-negative mass, particles come in two kinds (we omit the vacuum case here and the continuous spin representations):  Massive particles, which are indexed by a positive real number (the mass), and a half-integer (the spin).  Massless particles, which are indexed by a zero mass ( ), and a half-integer (the helicity).  Isn't that great? This is why it makes sense to talk about the mass and spin (or helicity) of particles: that's because those index the unitary irreducible representations of the Poincaré group! Moreover, the distinction between massive and massless particles, which is crucial in physics, appears naturally here in terms of representations. Beautiful!    "
},
{
  "id": "section-poincare-2",
  "level": "2",
  "url": "section-poincare.html#section-poincare-2",
  "type": "Objectives",
  "number": "5.8",
  "title": "",
  "body": " You should be able to:   Sketch how unitary irreducible representations of the Poincaré group are constructed using little groups.  State Wigner's classification of non-negative energy unitary irreducible representations of the Poincaré group.   "
},
{
  "id": "section-poincare-4-4",
  "level": "2",
  "url": "section-poincare.html#section-poincare-4-4",
  "type": "Remark",
  "number": "5.8.1",
  "title": "",
  "body": " The generators for Lorentz transformations are connected to the generators of rotations and boosts introduced in by where we raised indices using the Minkowski metric as usual.  "
},
{
  "id": "section-poincare-5-2-2",
  "level": "2",
  "url": "section-poincare.html#section-poincare-5-2-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Wigner's classification "
},
{
  "id": "section-poincare-5-2-4",
  "level": "2",
  "url": "section-poincare.html#section-poincare-5-2-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "little groups "
},
{
  "id": "section-poincare-5-2-6",
  "level": "2",
  "url": "section-poincare.html#section-poincare-5-2-6",
  "type": "Remark",
  "number": "5.8.2",
  "title": "",
  "body": " We note in passing that the Poincaré algebra has two Casimir invariants. One of them is and the other is constructed as with  is known as the Pauli-Lubanski pseudovector . In any case, since those are Casimir invariants, we can label the irreducible representations by the eigenvalues of these operators. In particular, the eigenvalue of on the state is What this means is that the mass squared  is one of the labels for representations of the Poincaré group. Thus mass appears naturally in this context; it is one of the labels that specify the representations of the Poincaré group.  "
},
{
  "id": "section-poincare-5-2-7",
  "level": "2",
  "url": "section-poincare.html#section-poincare-5-2-7",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "little group "
},
{
  "id": "section-poincare-5-3-2",
  "level": "2",
  "url": "section-poincare.html#section-poincare-5-3-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "vacuum "
},
{
  "id": "section-poincare-5-5-7",
  "level": "2",
  "url": "section-poincare.html#section-poincare-5-5-7",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "helicity "
},
{
  "id": "section-lie-classification",
  "level": "1",
  "url": "section-lie-classification.html",
  "type": "Section",
  "number": "5.9",
  "title": "Classification of simple Lie algebras",
  "body": " Classification of simple Lie algebras   You should be able to:   Sketch the main ideas behind the classification of simple Lie algebras.  State the result of the classification of simple Lie algebras.     In this section we will sketch the main ideas behind one of the most fundamental results in Lie theory, the classification of simple Lie algebras.    Simple Lie algebras  Recall the definition of simple groups (see ): a group is simple if it has no non-trivial (or proper) normal subgroups. It turns out that there is a similar concept of a simple Lie algebra, which we now define.   Lie subalgebra  Let be a Lie algebra. A Lie subalgebra is a subspace that is closed under the bracket. That is, for all , .    Invariant Lie subalgebra  A Lie subalgebra is invariant if for all and all , . In mathematical terminology, this is also called an ideal in the Lie algebra .   The notion of invariant subalgebras is closely connected to the notion of normal subgroups. Indeed, the definition is pretty much the same, with the operation of conjugation for groups replaced by the bracket operation for algebras. Concretely, one can show that invariant Lie subalgebras give rise to normal subgroups of Lie groups by exponentiation.   Simple Lie algebra  A Lie algebra is simple if it is non-abelian and has no non-trivial invariant Lie subalgebras. It is semisimple if it is a direct sum of simple Lie algebras.   This is the algebra counterpart to the notion of simple groups. It turns out that simple Lie algebras are very nice, and in fact can be fully classified. This is what we now turn to.    Construction of the classification  To classify simple Lie algebras one needs to introduce a number of concepts that we have not discussed yet. We will be very brief here and only sketch the construction. The starting point is a generalization of the highest weight construction of irreducible representations of to general Lie algebras. It turns out that the adjoint representation plays a special role in this construction, and in fact knowing the adjoint representation is sufficient to recover the whole Lie algebra (as expected, since the adjoint is determined by the structure constants). In the end, we use an explicit description of the adjoint representation in terms of weights to classify all simple Lie algebras.  Let us start by introducing a few concepts. Recall that the starting point of the highest weight construction for was to diagonalize one of the generators of the Lie algebra. In general, we want to simultaneously diagonalize as many generators as possible. For this to be possible, these generators must commute. We are led to the following definition:   Cartan subalgebra  Let be a Lie algebra. The Cartan subalgebra  is the abelian subalgebra spanned by the largest set of commuting Hermitian generators , . We call the rank of the Lie algebra .   Note that by definition, the generators of the Cartan subalgebra satisfy    One should not confuse the dimension of a Lie algebra with its rank. The dimension of is the dimension of the vector space, while the rank of is the dimension of its Cartan subalgebra. For instance, has dimension , while its rank is , since it has only one Cartan generator (see ).    Cartan subalgebra of  Let us first extract the Lie algebra . In general, it is straightforward to show that the Lie algebra is the algebra of traceless Hermitian matrices, with bracket given by the standard matrix commutator (more precisely, this defines the fundamental representation of ).  In the case of , the dimension of the space of traceless Hermitian matrices is . We can write down an explicit basis for traceless Hermitian matrices. This is given by the so-called Gell-Mann matrices : It is conventional to define the generators of in terms of the Gell-Mann matrices as . The commutation relations then give with the non-vanishing structure constants given by (with other non-vanishing ones related by symmetry):   Looking at the Gell-Mann matrices, we see that there are two diagonal generators with real eigenvalues: and . We conclude that these generate the Cartan subalgebra of . Thus, while the dimension of is , its rank is . In general, the dimension of is while its rank is .   We want to continue mimicking the highest weight construction for . We construct representations of by constructing the vector space on which they act. We take a basis for that vector space consisting of eigenvectors of the simultaneously diagonalizable Cartan generators. To each such basis vector is associated a vector of eigenvalues of this basis vector under the action of the Cartan generators . That is,    Weight vector  The weight vectors of a representation of a Lie algebra are the vectors of eigenvalues of the eigenvectors of the Cartan generators. These vectors live in , where is the rank of . We call the weight space of .    Note that the weight space is the same for all representations of a Lie algebra , but the weight vectors change. In fact, one can think of a representation as being determined by a set of weights in weight space.  This is indeed the natural generalization of the highest weight construction for . In this case, there was only one Cartan generator, so the weight space was one-dimensional, i.e. it was just . The weight vectors of a representation were given by the half-integers , for some non-negative half-integer .    The weights of the fundamental representation of  Going back to , with generators given by the Gell-Mann matrices (see ), we can extract the weights of the representation by calculating the eigenvalues of the Cartan generators for the basis vectors , , on which the representation acts. We get So the weight vectors of the fundamental representation are , and , which live in the weight space .   It turns out that the adjoint representation plays a very special role.   Root  The roots of a Lie algebra are the non-zero weights of its adjoint representation.   The roots play an important role in the highest weight construction of representations. First, one can show that if is a root, then is also a root. So roots come in pairs . It turns out that the generators of the Lie algebra that are not generators of the Cartan subalgebra can also be grouped in pairs , which play the role of raising and lowering operators. Indeed, one can show that if is an eigenvector of the Cartan generators , with eigenvalue , then In other words, is also an eigenvector of the Cartan generators, but with eigenvalues raised or lowered by the value of the corresponding root . In this way, we can define the notion of highest weight vector, and construct representations using the raising and lowering operators associated to the roots of the Lie algebra.  In fact we can also use the result above to determine the roots. If we can rearrange the remaining generators of the Lie algebra into pairs of raising and lowering operators , then we can determine the roots by evaluating The give the components of the root vector associated to this pair of lowering and raising operators. Note that to calculate these commutators, we can use whatever representation we want. So in this way, if we can identify the pairs of raising and lowering operators, we can obtain the roots without ever writing down the adjoint representation, for instance by calculating commutators using the simpler fundamental representation.   Roots of  One way to find the roots of is to write down the matrices corresponding to the Cartan generators and in the adjoint representation, and extract their eigenvalues. Or, we can use our knowledge of the Gell-Mann matrices and deduce the three pairs of raising and lowering operators. Indeed, , and form pairs of Pauli matrices embedded in matrices. So the pairs of raising and lowering operators for should be: Then we can calculate the commutators to determine the roots .  First, for , the commutator with is just the same as for , so we get: which means that . Furthermore, commutes with and , and hence that is Thus the first two roots are .  For and we can calculate the commutator explicitly using the fundamental representation (Gell-Mann matrices). We get: Thus the remaining four roots are and . The resulting root system is shown in .    The root system for (taken from Wikipedia ).    But our goal here is not to construct representations, but to classify simple Lie algebras. It turns out that the roots are key for this as well. Indeed, the roots tell us not only something about the adjoint representation, but in fact they can be used to reconstruct the whole algebra itself. This is perhaps expected, since the adjoint representation is defined in terms of the structure constants, and hence should package the information content of the Lie algebra itself.  To see how this goes we need a few more definitions.   Positive and simple root  A positive weight is a weight of a representation such that the first non-zero component is positive. A positive root is a positive weight for the adjoint representation. A simple root is a positive root that cannot be written as a linear combination of other positive roots with all coefficients being positive.   One can show that knowing the simple roots is in fact sufficient to determine all roots of a Lie algebra, because of the symmetries of a root system. The simple roots in fact form a basis for , so, in particular, there are simple roots, where is the rank of the Lie algebra.   Simple roots for  In we determined that the roots of are , and . The positive roots are then , and . Since we see that is not a simple root. The other two positive roots, , are the simple roots of .     Root systems  The discussion of the preceding section shows that to a Lie algebra , we can associate a bunch of roots living in weight space by looking at the eigenvalues of the adjoint representation. These roots form what is called a root system . It turns out that root systems are very constrained. A random bunch of vectors in will generally not form a root system for some Lie algebra. It turns out that root systems can be defined abstractly, independently of Lie algebras, which we now do. In fact, we note here that root systems appear in many different contexts in mathematics, not just in the context of Lie theory.   Root system  A root system  in is a finite number of vectors (roots) in such that:  The roots span .  For any root , the only scalar multiples of that are in are .  For every , is closed under reflections through the hyperplane perpendicular to . This can be rephrased as the condition that for any two we must have that   For any two       Note that one can construct root systems by putting together smaller root systems. Two root systems can be combined into a bigger one by considering the spaces and as mutually orthogonal subspaces of a bigger space . Then the two root systems form a bigger root system in . We say that root systems that cannot be obtained in this way are irreducible . In other words, a root system is irreducible if it cannot be partitioned into two root systems such that for all and .  The crucial result in our context is that there is a one-to-one correspondence between simple Lie algebras and irreducible root systems (up to isomorphisms) . This is absolutely key. We have already seen how, given a Lie algebra , we can calculate its roots, which are the weights of its adjoint representation. Then one can show that for any simple Lie algebra, these roots form an irreducible root system, according to the definition above. So we know that we can assign a unique irreducible root system to a simple Lie algebra.  What needs to be shown is the reverse direction. First, we must show that starting with an irreducible root system, we can assign at most one associated simple Lie algebra. In other words, two non-isomorphic simple Lie algebras cannot share the same irreducible root system. This is not so trivial, but intuitively, it is expected, since two non-isomorphic simple Lie algebras cannot have the same structure constants, and hence cannot have the same roots. Second, we must show that to any irreducible root system one can assign at least one simple Lie algebra. In other words, that any irreducible root system arises as the root system of a simple Lie algebra. As we will see, this is clear for the four infinite families of irreducible root systems, since those arise as root systems of basic matrix Lie groups. But it is not so obvious to prove for the five exceptional root systems.    Classification of simple Lie algebras  The fact that simple Lie algebras are in one-to-one correspondence with irreducible root systems (up to isomorphisms) implies that to classify simple Lie algebras, we only need to classify irreducible root systems, which is a nice combinatorial problem. Root systems are in fact nicely encapsulated into so-called Dynkin diagrams .  We construct the Dynkin diagram associated to a root system as follows. We assign a node to each of the simple roots. Then we draw edges between nodes according to the angle between the roots. The definition of a root system implies that the only possible angles between two simple root vectors are , , and . We draw an edge between nodes as follows:  No edge if the root vectors are perpendicular ( );  A single edge if the angle between the root vectors is ;  A double edge if the angle between the root vectors is ;  A triple edge if the angle between the root vectors is .  Moreover, in the last two cases, one can show that the two root vectors cannot have equal length. Thus we draw an arrow pointing towards the shorter vector.   Dynkin diagram for  Going back to , we found that the two simple roots are given by . So the Dynkin diagram will have two nodes. The angle between the two simple roots is , and hence the two nodes are connected by a single edge. The Dynkin diagram of is shown in .    The Dynkin diagram for .    Using Dynkin diagrams, one can classify all possible irreducible root systems, and hence all simple Lie algebras (up to isomorphisms). The classification is shown in . It turns out that there are four infinite families, usually denoted by and , and five exceptional cases, denoted by , , , and .    Classification of irreducible root systems in terms of Dynkin diagrams (taken from Wikipedia ).   The infinite families correspond to the root systems of well-known simple Lie algebras. We have that , , , and . The only family that we have not studied in this class is , which corresponds to the Lie algebra associated to symplectic matrices.  The five exceptional root systems also correspond to simple Lie algebras, but those are not realized in terms of matrices with simple properties (such as orthogonal, unitary, symplectic, etc.). But these exceptional Lie algebras are common in physics: for instance, in one flavour of string theory (so-called heterotic string theory ), the starting gauge group of the theory is , where is the Lie group whose Lie algebra has root system given by the exceptional case.   Looking at , we see that the infinite families and , as well as the exceptional cases are special because they only have single edges. We call such diagrams simply laced . Those Dynkin diagrams arise often in many different contexts in mathematics. Whenever these diagrams arise, we refer to their classification in mathematics as an ADE classification .    "
},
{
  "id": "section-lie-classification-2",
  "level": "2",
  "url": "section-lie-classification.html#section-lie-classification-2",
  "type": "Objectives",
  "number": "5.9",
  "title": "",
  "body": " You should be able to:   Sketch the main ideas behind the classification of simple Lie algebras.  State the result of the classification of simple Lie algebras.   "
},
{
  "id": "section-lie-classification-4-3",
  "level": "2",
  "url": "section-lie-classification.html#section-lie-classification-4-3",
  "type": "Definition",
  "number": "5.9.1",
  "title": "Lie subalgebra.",
  "body": " Lie subalgebra  Let be a Lie algebra. A Lie subalgebra is a subspace that is closed under the bracket. That is, for all , .  "
},
{
  "id": "section-lie-classification-4-4",
  "level": "2",
  "url": "section-lie-classification.html#section-lie-classification-4-4",
  "type": "Definition",
  "number": "5.9.2",
  "title": "Invariant Lie subalgebra.",
  "body": " Invariant Lie subalgebra  A Lie subalgebra is invariant if for all and all , . In mathematical terminology, this is also called an ideal in the Lie algebra .  "
},
{
  "id": "section-lie-classification-4-6",
  "level": "2",
  "url": "section-lie-classification.html#section-lie-classification-4-6",
  "type": "Definition",
  "number": "5.9.3",
  "title": "Simple Lie algebra.",
  "body": " Simple Lie algebra  A Lie algebra is simple if it is non-abelian and has no non-trivial invariant Lie subalgebras. It is semisimple if it is a direct sum of simple Lie algebras.  "
},
{
  "id": "section-lie-classification-5-4",
  "level": "2",
  "url": "section-lie-classification.html#section-lie-classification-5-4",
  "type": "Definition",
  "number": "5.9.4",
  "title": "Cartan subalgebra.",
  "body": " Cartan subalgebra  Let be a Lie algebra. The Cartan subalgebra  is the abelian subalgebra spanned by the largest set of commuting Hermitian generators , . We call the rank of the Lie algebra .  "
},
{
  "id": "section-lie-classification-5-6",
  "level": "2",
  "url": "section-lie-classification.html#section-lie-classification-5-6",
  "type": "Remark",
  "number": "5.9.5",
  "title": "",
  "body": " One should not confuse the dimension of a Lie algebra with its rank. The dimension of is the dimension of the vector space, while the rank of is the dimension of its Cartan subalgebra. For instance, has dimension , while its rank is , since it has only one Cartan generator (see ).  "
},
{
  "id": "section-lie-classification-5-7",
  "level": "2",
  "url": "section-lie-classification.html#section-lie-classification-5-7",
  "type": "Example",
  "number": "5.9.6",
  "title": "Cartan subalgebra of <span class=\"process-math\">\\(\\mathfrak{su}(3)\\)<\/span>.",
  "body": " Cartan subalgebra of  Let us first extract the Lie algebra . In general, it is straightforward to show that the Lie algebra is the algebra of traceless Hermitian matrices, with bracket given by the standard matrix commutator (more precisely, this defines the fundamental representation of ).  In the case of , the dimension of the space of traceless Hermitian matrices is . We can write down an explicit basis for traceless Hermitian matrices. This is given by the so-called Gell-Mann matrices : It is conventional to define the generators of in terms of the Gell-Mann matrices as . The commutation relations then give with the non-vanishing structure constants given by (with other non-vanishing ones related by symmetry):   Looking at the Gell-Mann matrices, we see that there are two diagonal generators with real eigenvalues: and . We conclude that these generate the Cartan subalgebra of . Thus, while the dimension of is , its rank is . In general, the dimension of is while its rank is .  "
},
{
  "id": "section-lie-classification-5-9",
  "level": "2",
  "url": "section-lie-classification.html#section-lie-classification-5-9",
  "type": "Definition",
  "number": "5.9.7",
  "title": "Weight vector.",
  "body": " Weight vector  The weight vectors of a representation of a Lie algebra are the vectors of eigenvalues of the eigenvectors of the Cartan generators. These vectors live in , where is the rank of . We call the weight space of .  "
},
{
  "id": "section-lie-classification-5-10",
  "level": "2",
  "url": "section-lie-classification.html#section-lie-classification-5-10",
  "type": "Remark",
  "number": "5.9.8",
  "title": "",
  "body": " Note that the weight space is the same for all representations of a Lie algebra , but the weight vectors change. In fact, one can think of a representation as being determined by a set of weights in weight space.  This is indeed the natural generalization of the highest weight construction for . In this case, there was only one Cartan generator, so the weight space was one-dimensional, i.e. it was just . The weight vectors of a representation were given by the half-integers , for some non-negative half-integer .  "
},
{
  "id": "section-lie-classification-5-11",
  "level": "2",
  "url": "section-lie-classification.html#section-lie-classification-5-11",
  "type": "Example",
  "number": "5.9.9",
  "title": "The weights of the fundamental representation of <span class=\"process-math\">\\(\\mathfrak{su}(3)\\)<\/span>.",
  "body": " The weights of the fundamental representation of  Going back to , with generators given by the Gell-Mann matrices (see ), we can extract the weights of the representation by calculating the eigenvalues of the Cartan generators for the basis vectors , , on which the representation acts. We get So the weight vectors of the fundamental representation are , and , which live in the weight space .  "
},
{
  "id": "section-lie-classification-5-13",
  "level": "2",
  "url": "section-lie-classification.html#section-lie-classification-5-13",
  "type": "Definition",
  "number": "5.9.10",
  "title": "Root.",
  "body": " Root  The roots of a Lie algebra are the non-zero weights of its adjoint representation.  "
},
{
  "id": "example-roots-su3",
  "level": "2",
  "url": "section-lie-classification.html#example-roots-su3",
  "type": "Example",
  "number": "5.9.11",
  "title": "Roots of <span class=\"process-math\">\\(\\mathfrak{su}(3)\\)<\/span>.",
  "body": " Roots of  One way to find the roots of is to write down the matrices corresponding to the Cartan generators and in the adjoint representation, and extract their eigenvalues. Or, we can use our knowledge of the Gell-Mann matrices and deduce the three pairs of raising and lowering operators. Indeed, , and form pairs of Pauli matrices embedded in matrices. So the pairs of raising and lowering operators for should be: Then we can calculate the commutators to determine the roots .  First, for , the commutator with is just the same as for , so we get: which means that . Furthermore, commutes with and , and hence that is Thus the first two roots are .  For and we can calculate the commutator explicitly using the fundamental representation (Gell-Mann matrices). We get: Thus the remaining four roots are and . The resulting root system is shown in .    The root system for (taken from Wikipedia ).   "
},
{
  "id": "section-lie-classification-5-19",
  "level": "2",
  "url": "section-lie-classification.html#section-lie-classification-5-19",
  "type": "Definition",
  "number": "5.9.13",
  "title": "Positive and simple root.",
  "body": " Positive and simple root  A positive weight is a weight of a representation such that the first non-zero component is positive. A positive root is a positive weight for the adjoint representation. A simple root is a positive root that cannot be written as a linear combination of other positive roots with all coefficients being positive.  "
},
{
  "id": "section-lie-classification-5-21",
  "level": "2",
  "url": "section-lie-classification.html#section-lie-classification-5-21",
  "type": "Example",
  "number": "5.9.14",
  "title": "Simple roots for <span class=\"process-math\">\\(\\mathfrak{su}(3)\\)<\/span>.",
  "body": " Simple roots for  In we determined that the roots of are , and . The positive roots are then , and . Since we see that is not a simple root. The other two positive roots, , are the simple roots of .  "
},
{
  "id": "section-lie-classification-6-2",
  "level": "2",
  "url": "section-lie-classification.html#section-lie-classification-6-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "root system "
},
{
  "id": "section-lie-classification-6-3",
  "level": "2",
  "url": "section-lie-classification.html#section-lie-classification-6-3",
  "type": "Definition",
  "number": "5.9.15",
  "title": "Root system.",
  "body": " Root system  A root system  in is a finite number of vectors (roots) in such that:  The roots span .  For any root , the only scalar multiples of that are in are .  For every , is closed under reflections through the hyperplane perpendicular to . This can be rephrased as the condition that for any two we must have that   For any two      "
},
{
  "id": "section-lie-classification-6-4",
  "level": "2",
  "url": "section-lie-classification.html#section-lie-classification-6-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "irreducible "
},
{
  "id": "section-lie-classification-7-2",
  "level": "2",
  "url": "section-lie-classification.html#section-lie-classification-7-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "Dynkin diagrams "
},
{
  "id": "section-lie-classification-7-4",
  "level": "2",
  "url": "section-lie-classification.html#section-lie-classification-7-4",
  "type": "Example",
  "number": "5.9.16",
  "title": "Dynkin diagram for <span class=\"process-math\">\\(\\mathfrak{su}(3)\\)<\/span>.",
  "body": " Dynkin diagram for  Going back to , we found that the two simple roots are given by . So the Dynkin diagram will have two nodes. The angle between the two simple roots is , and hence the two nodes are connected by a single edge. The Dynkin diagram of is shown in .    The Dynkin diagram for .   "
},
{
  "id": "figure-dynkin",
  "level": "2",
  "url": "section-lie-classification.html#figure-dynkin",
  "type": "Figure",
  "number": "5.9.18",
  "title": "",
  "body": "  Classification of irreducible root systems in terms of Dynkin diagrams (taken from Wikipedia ).  "
},
{
  "id": "section-lie-classification-7-9",
  "level": "2",
  "url": "section-lie-classification.html#section-lie-classification-7-9",
  "type": "Remark",
  "number": "5.9.19",
  "title": "",
  "body": " Looking at , we see that the infinite families and , as well as the exceptional cases are special because they only have single edges. We call such diagrams simply laced . Those Dynkin diagrams arise often in many different contexts in mathematics. Whenever these diagrams arise, we refer to their classification in mathematics as an ADE classification .  "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
