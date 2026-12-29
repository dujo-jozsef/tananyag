#include <iostream>
using namespace std;
int main() 
{
    cout << "Üdv néked!" << endl;
    int evek_szama;
    cout << "Hány éves vagy?";
    cin >> evek_szama;
    if (evek_szama < 14 ) {
		cout << "Jé, hogyhogy más középiskolás vagy?";
	} else {
		cout << "Jövőre " << evek_szama+1 << " éves leszel" << endl;
	}
    return 0;
}
